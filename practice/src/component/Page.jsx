import React from "react";

function Page({ username, id, age }) {
  return (
    <div>
      <h1>user Details</h1>
      <div>
        <h4>username is : {username}</h4>
        <h4>username id : {id}</h4>
        <h4>username age : {age}</h4>
      </div>
    </div>
  );
}

export default Page;
