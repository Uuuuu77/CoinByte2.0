const { test } = require("node:test");
const assert = require("node:assert/strict");
const { toPublicUser } = require("../controllers/authController");

test("toPublicUser removes the password hash from the user document", () => {
  const userDocument = {
    toObject: () => ({
      _id: "user-1",
      username: "alice",
      email: "alice@example.com",
      password: "$2a$12$examplehash",
    }),
  };

  const publicUser = toPublicUser(userDocument);

  assert.equal(publicUser.username, "alice");
  assert.equal(publicUser.email, "alice@example.com");
  assert.equal("password" in publicUser, false);
});
