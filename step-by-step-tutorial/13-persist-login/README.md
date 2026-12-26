# 13 — Persist Login (Day 02 Part 7, optional)

In `LoginComponent`, add `user$`, `currentUser`, `currentPassword`, inject `Router`.
On submit GET `/employees?username=...`, compare credentials, then:
- valid → `localStorage.setItem('validuser', user)` and `router.navigateByUrl('/home')`
- invalid → `router.navigateByUrl('/login')`
