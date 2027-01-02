from tests.conftest import auth


def test_health(client):
    assert client.get("/api/health").json() == {"status": "ok"}


# ---------- auth ----------
def test_login_wrong_password(client):
    r = client.post("/api/auth/login", json={"email": "learner@acme.com", "password": "nope"})
    assert r.status_code == 401


def test_requires_token(client):
    assert client.get("/api/catalog").status_code == 401


def test_me_and_update(client, learner_h):
    me = client.get("/api/auth/me", headers=learner_h).json()
    assert me["role"] == "learner"
    r = client.patch("/api/auth/me", json={"hours_per_week": 10}, headers=learner_h)
    assert r.json()["hours_per_week"] == 10


def test_change_password(client, learner_h):
    r = client.post("/api/auth/change-password",
                    json={"current_password": "LearnerPass1", "new_password": "NewPass1234"}, headers=learner_h)
    assert r.status_code == 204
    auth(client, "learner@acme.com", "NewPass1234")


def test_seeded_admin_must_change_password(client, admin_h):
    assert client.get("/api/auth/me", headers=admin_h).json()["must_change_password"] is True


# ---------- catalog ----------
def test_catalog_has_all_content(client, learner_h):
    c = client.get("/api/catalog", headers=learner_h).json()
    assert len(c["phases"]) == 9
    assert len(c["categories"]) == 27
    assert len(c["topics"]) == 277
    assert sum(t["has_lesson"] for t in c["topics"]) == 277


def test_topic_detail_with_lesson_and_resources(client, learner_h):
    t = client.get("/api/topics/aif13", headers=learner_h).json()
    assert t["title"].startswith("RAG")
    assert t["lesson"]["quiz"]
    assert all(r["url"].startswith("https://") for r in t["resources"])


def test_unknown_topic_404(client, learner_h):
    assert client.get("/api/topics/nope", headers=learner_h).status_code == 404


def test_learner_cannot_edit_content(client, learner_h):
    r = client.put("/api/topics/aif13/lesson", json={"sections": []}, headers=learner_h)
    assert r.status_code == 403


def test_admin_creates_and_edits_topic(client, admin_h):
    body = {"id": "abt99", "category": "ai-builder-toolkit", "title": "Test topic", "hours": 2}
    assert client.post("/api/topics", json=body, headers=admin_h).status_code == 201
    upd = dict(body)
    upd.pop("id")
    upd["title"] = "Renamed"
    assert client.put("/api/topics/abt99", json=upd, headers=admin_h).json()["title"] == "Renamed"
    r = client.put("/api/topics/abt99/lesson", json={"sections": [{"h": "Intro", "p": ["Hello"]}]}, headers=admin_h)
    assert r.json()["lesson"]["sections"][0]["h"] == "Intro"
    assert client.delete("/api/topics/abt99", headers=admin_h).status_code == 204


def test_create_topic_bad_category(client, admin_h):
    r = client.post("/api/topics", json={"id": "x1", "category": "missing", "title": "X"}, headers=admin_h)
    assert r.status_code == 400


# ---------- progress ----------
def test_progress_upsert_is_partial_and_per_user(client, learner_h):
    r = client.put("/api/progress/me/hsw01", json={"status": 1, "key_points": [True, False]}, headers=learner_h)
    assert r.status_code == 200
    r = client.put("/api/progress/me/hsw01", json={"notes": "DNS first"}, headers=learner_h)
    p = r.json()
    assert p["status"] == 1 and p["notes"] == "DNS first" and p["key_points"] == [True, False]
    other = auth(client, "other@acme.com", "OtherPass1")
    assert client.get("/api/progress/me", headers=other).json() == []


def test_private_answers_belong_to_one_person(client, learner_h, admin_h):
    assert client.get("/api/answers/me").status_code == 401
    body = {"answers": [{"topic_id": "iq-intro", "answer": "First", "points": [["DNS", "The phone book"]]}]}
    assert client.put("/api/answers/me", json=body, headers=learner_h).status_code == 200
    # Loading a file again replaces an answer and keeps the ones it does not mention.
    client.put("/api/answers/me", json={"answers": [{"topic_id": "iq-risks", "answer": "Risks"}]}, headers=learner_h)
    body["answers"][0]["answer"] = "Second"
    rows = client.put("/api/answers/me", json=body, headers=learner_h).json()
    assert {x["topic_id"]: x["answer"] for x in rows} == {"iq-intro": "Second", "iq-risks": "Risks"}
    assert client.get("/api/answers/me", headers=admin_h).json() == []


def test_private_answers_validation(client, learner_h):
    bad = {"answers": [{"topic_id": "iq-nope", "answer": "x"}]}
    assert client.put("/api/answers/me", json=bad, headers=learner_h).status_code == 422
    assert client.put("/api/answers/me", json={"answers": []}, headers=learner_h).status_code == 422


def test_progress_validation(client, learner_h):
    assert client.put("/api/progress/me/hsw01", json={"status": 9}, headers=learner_h).status_code == 422


def test_admin_lesson_edit_keeps_prep(client, admin_h):
    lesson = client.get("/api/topics/iq-late-project", headers=admin_h).json()["lesson"]
    r = client.put("/api/topics/iq-late-project/lesson", json=lesson, headers=admin_h)
    assert r.json()["lesson"]["prep"] == lesson["prep"]


# ---------- users & teams ----------
def test_admin_creates_user_who_can_log_in(client, admin_h):
    teams = client.get("/api/teams", headers=admin_h).json()
    r = client.post("/api/users", json={"email": "New@Acme.com", "name": "New Person", "role": "learner",
                                        "team_id": teams[0]["id"], "temporary_password": "TempPass123"},
                    headers=admin_h)
    assert r.status_code == 201 and r.json()["must_change_password"] is True
    auth(client, "new@acme.com", "TempPass123")


def test_duplicate_user_rejected(client, admin_h):
    r = client.post("/api/users", json={"email": "learner@acme.com", "name": "Dup",
                                        "temporary_password": "TempPass123"}, headers=admin_h)
    assert r.status_code == 409


def test_admin_cannot_demote_self(client, admin_h):
    me = client.get("/api/auth/me", headers=admin_h).json()
    assert client.patch(f"/api/users/{me['id']}", json={"role": "learner"}, headers=admin_h).status_code == 400


def test_learner_cannot_list_users(client, learner_h):
    assert client.get("/api/users", headers=learner_h).status_code == 403


def test_manager_sees_only_own_team(client, manager_h, learner_h):
    client.put("/api/progress/me/hsw01", json={"status": 3}, headers=learner_h)
    teams = client.get("/api/teams", headers=manager_h).json()
    assert [t["name"] for t in teams] == ["Team A"]
    r = client.get(f"/api/teams/{teams[0]['id']}/progress", headers=manager_h).json()
    lee = next(m for m in r["members"] if m["email"] == "learner@acme.com")
    assert lee["done"] == 1 and lee["total"] == 277 and lee["by_phase"]["1"]["done"] == 1


def test_manager_blocked_from_other_team(client, manager_h, admin_h):
    team_b = next(t for t in client.get("/api/teams", headers=admin_h).json() if t["name"] == "Team B")
    assert client.get(f"/api/teams/{team_b['id']}/progress", headers=manager_h).status_code == 403


def test_deactivated_user_cannot_use_token(client, admin_h, learner_h):
    users = client.get("/api/users", headers=admin_h).json()
    lee = next(u for u in users if u["email"] == "learner@acme.com")
    client.patch(f"/api/users/{lee['id']}", json={"is_active": False}, headers=admin_h)
    assert client.get("/api/catalog", headers=learner_h).status_code == 401


def test_large_responses_are_compressed(client, learner_h):
    r = client.get("/api/catalog", headers={**learner_h, "Accept-Encoding": "gzip"})
    assert r.status_code == 200
    assert r.headers.get("content-encoding") == "gzip"


# ---------- audio ----------
def test_audio_needs_login_and_serves_file(client, learner_h, tmp_path, monkeypatch):
    from app.config import get_settings
    monkeypatch.setattr(get_settings(), "audio_dir", str(tmp_path))
    (tmp_path / "hi").mkdir()
    (tmp_path / "hi" / "hsw01.mp3").write_bytes(b"ID3fake")
    assert client.get("/api/topics/hsw01/audio/hi").status_code == 401
    r = client.get("/api/topics/hsw01/audio/hi", headers=learner_h)
    assert r.status_code == 200
    assert r.headers["content-type"] == "audio/mpeg"
    assert r.content == b"ID3fake"
    assert client.get("/api/topics/hsw01", headers=learner_h).json()["audio_langs"] == ["hi"]
    assert client.get("/api/topics/hsw02", headers=learner_h).json()["audio_langs"] == []


def test_audio_lists_both_languages(client, learner_h, tmp_path, monkeypatch):
    from app.config import get_settings
    monkeypatch.setattr(get_settings(), "audio_dir", str(tmp_path))
    for lang in ("hi", "en"):
        (tmp_path / lang).mkdir()
        (tmp_path / lang / "hsw01.mp3").write_bytes(b"x")
    assert client.get("/api/topics/hsw01", headers=learner_h).json()["audio_langs"] == ["hi", "en"]
    assert client.get("/api/topics/hsw01/audio/en", headers=learner_h).status_code == 200


def test_audio_missing_unknown_topic_or_language_404(client, learner_h, tmp_path, monkeypatch):
    from app.config import get_settings
    monkeypatch.setattr(get_settings(), "audio_dir", str(tmp_path))
    assert client.get("/api/topics/hsw01/audio/hi", headers=learner_h).status_code == 404
    assert client.get("/api/topics/nope/audio/hi", headers=learner_h).status_code == 404
    assert client.get("/api/topics/hsw01/audio/fr", headers=learner_h).status_code == 404


# ---------- speed: catalog cache and read sessions ----------
def test_catalog_shows_edits_straight_away(client):
    h = auth(client, "admin@acme.com", "AdminPass123")
    before = client.get("/api/catalog", headers=h).json()
    t = before["topics"][0]
    full = client.get(f"/api/topics/{t['id']}", headers=h).json()
    body = {k: full[k] for k in ("category", "depth", "priority", "kind", "hours", "order", "status", "summary", "why",
                                 "concepts", "do_it", "prove", "interview", "covers")}
    body |= {"title": "Renamed topic", "resources": [r["key"] for r in full["resources"]]}
    assert client.put(f"/api/topics/{t['id']}", json=body, headers=h).status_code == 200
    after = client.get("/api/catalog", headers=h).json()
    assert next(x for x in after["topics"] if x["id"] == t["id"])["title"] == "Renamed topic"
    assert client.delete(f"/api/topics/{t['id']}", headers=h).status_code == 204
    assert t["id"] not in {x["id"] for x in client.get("/api/catalog", headers=h).json()["topics"]}


def test_repeat_catalog_needs_only_two_queries(client):
    from sqlalchemy import event

    from app.db import engine
    h = auth(client, "learner@acme.com", "LearnerPass1")
    first = client.get("/api/catalog", headers=h).json()
    seen = []
    listener = lambda conn, cur, stmt, *a: seen.append(stmt)  # noqa: E731
    event.listen(engine, "before_cursor_execute", listener)
    try:
        assert client.get("/api/catalog", headers=h).json() == first
    finally:
        event.remove(engine, "before_cursor_execute", listener)
    assert len(seen) == 2  # who is asking, and has anything changed


def test_catalog_still_needs_login(client):
    client.get("/api/catalog", headers=auth(client, "learner@acme.com", "LearnerPass1"))
    assert client.get("/api/catalog").status_code == 401
