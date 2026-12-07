import React, { Suspense, use } from "react";

interface User {
  id: number;
  firstName: string;
  lastName: string;
}
interface UserResponse {
  users: User[];
}
function getUser(): Promise<UserResponse> {
  return fetch("https://dummyjson.com/users").then((res) => res.json());
}

function UserList({ usersPromise }: { usersPromise: Promise<UserResponse> }) {
  const getUsersList = use(usersPromise);
  return (
    <div>
      {getUsersList.users.map((user) => (
        <div key={user.id}>
          <p>
            {user.firstName} - {user.lastName}
          </p>
        </div>
      ))}
    </div>
  );
}


export default function UseHookExample() {
  const usersPromise = getUser();
  return (
    <div>
      <h1>Use Hook Example</h1>
      <Suspense fallback={<div> loading .... </div>}>
        <UserList usersPromise={usersPromise} />
      </Suspense>
    </div>
  );
}
