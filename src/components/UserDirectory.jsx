import { useEffect, useState } from "react";

const API_URL = "https://jsonplaceholder.typicode.com";

function readJson(response) {
  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }
  return response.json();
}

export default function UserDirectory() {
  const [directory, setDirectory] = useState(null);
  const [userId, setUserId] = useState("");
  const [profileResult, setProfileResult] = useState(null);

  const users = directory?.users ?? [];
  const selected = profileResult?.userId === userId ? profileResult : null;
  const user = selected?.user;

  // Fetch the dropdown options on mount.
  useEffect(() => {
    async function loadUsers() {
      try {
        const response = await fetch(`${API_URL}/users`);
        const users = await readJson(response);
        setDirectory({ users });
      } catch (error) {
        setDirectory({ error: error.message });
      }
    }

    loadUsers();
  }, []);

  // Fetch the selected profile when userId changes without abort controller.

//   useEffect(() => {
//     if (!userId) return;

//     fetch(`${API_URL}/users/${userId}`)
//       .then(readJson)
//       .then((user) => setProfileResult({ userId, user }))
//       .catch((error) => setProfileResult({ userId, error: error.message }));
//   }, [userId]);

  // Fetch the selected profile when userId changes with abort controller.
  useEffect(() => {
    if (!userId) return;

    const controller = new AbortController();

    async function loadProfile() {
      try {
        const response = await fetch(`${API_URL}/users/${userId}`, {
          signal: controller.signal,
        });
        const user = await readJson(response);

        if (!controller.signal.aborted) {
          setProfileResult({ userId, user });
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setProfileResult({ userId, error: error.message });
        }
      }
    }

    loadProfile();

    return () => controller.abort();
  }, [userId]);

  function selectUser(event) {
    setUserId(event.target.value);
    setProfileResult(null);
  }

  return (
    <section className="mx-auto w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
        User directory
      </h2>

      <label className="mt-5 block text-sm font-medium text-slate-700">
        Select a user
        <select
          value={userId}
          onChange={selectUser}
          disabled={users.length === 0}
          className="mt-2 block w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-base text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500"
        >
          <option value="">
            {directory ? "Choose a user" : "Loading users…"}
          </option>
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.name}
            </option>
          ))}
        </select>
      </label>

      {directory?.error && (
        <p
          role="alert"
          className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-800"
        >
          Could not load users. {directory.error}
        </p>
      )}
      {directory?.users && users.length === 0 && (
        <p className="mt-4 text-sm text-slate-600">No users found.</p>
      )}
      {userId && !selected && (
        <p
          role="status"
          className="mt-5 rounded-xl bg-slate-50 p-4 text-sm text-slate-600"
        >
          Loading profile…
        </p>
      )}
      {selected?.error && (
        <p
          role="alert"
          className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-800"
        >
          Could not load the profile. {selected.error}
        </p>
      )}
      {user && (
        <div className="mt-5 flex items-center gap-4 rounded-xl border border-indigo-100 bg-indigo-50 p-4">
          <span
            aria-hidden="true"
            className="grid size-12 shrink-0 place-items-center rounded-full bg-indigo-100 text-lg font-semibold text-indigo-800"
          >
            {user.name.charAt(0)}
          </span>
          <div className="min-w-0">
            <h3 className="font-semibold text-slate-900">{user.name}</h3>
            <p className="mt-1 break-all text-sm text-slate-700">
              {user.email}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
