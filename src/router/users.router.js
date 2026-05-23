import { Router } from "express";
import passport from "passport";

import {
  getUsers,
  registerUser,
  loginUser,
  failRegister,
  failLogin,
  logoutUser,
  currentUser,
} from "../controllers/users.controller.js";

const router = Router();

router.get("/users", getUsers);

router.post(
  "/register",
  passport.authenticate("register", {
    failureRedirect: "/api/users/failRegister",
    session: false,
  }),
  registerUser
);

router.post(
  "/login",
  passport.authenticate("login", {
    failureRedirect: "/api/users/failLogin",
    session: false,
  }),
  loginUser
);

router.get("/failRegister", failRegister);

router.get("/failLogin", failLogin);

router.get("/logout", logoutUser);

router.get(
  "/current",
  passport.authenticate("jwt", { session: false }),
  currentUser
);

/*
router.get(
  "/github",
  passport.authenticate("github", { session: false })
);

router.get(
  "/github/callback",
  passport.authenticate("github", {
    failureRedirect: "/api/users/failLogin",
    session: false,
  }),
  (req, res) => {

    return res.status(200).json({
      message: "Usuario logueado correctamente",
    });

  }
);
*/

export default router;