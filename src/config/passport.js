import passport from "passport";
import passportJwt from "passport-jwt";
import passportLocal from "passport-local";
import { Strategy as GithubStrategy } from "passport-github2";

import User from "../models/user.model.js";

import {
  hashPassword,
  comparePassword,
} from "../utils/bcrypt.js";

const { Strategy: JWTStrategy, ExtractJwt } = passportJwt;
const { Strategy: LocalStrategy } = passportLocal;

const opts = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: process.env.JWT_SECRET,
};

export const initializePassport = () => {

  passport.use(
    "jwt",

    new JWTStrategy(
      opts,

      async (jwt_payload, done) => {

        try {

          const user = await User.findOne({
            email: jwt_payload.email,
          });

          if (!user) {

            return done(null, false, {
              message: "No existe usuario con ese correo",
            });

          }

          return done(null, user);

        } catch (error) {

          return done(error, false, {
            message: "Error al obtener el usuario",
          });

        }
      }
    )
  );

  passport.use(
    "register",

    new LocalStrategy(
      {
        usernameField: "email",
        passwordField: "password",
        passReqToCallback: true,
      },

      async (req, email, password, done) => {

        try {

          const { name, role } = req.body;

          const user = await User.findOne({ email });

          if (user) {

            return done(null, false, {
              message: "El usuario ya existe",
            });

          }

          const hashedPassword = await hashPassword(password);

          const newUser = {
            email,
            password: hashedPassword,
            name: name || "Username",
            role: role || "User",
          };

          const createdUser = await User.create(newUser);

          return done(null, createdUser);

        } catch (error) {

          console.error("Error al registrar usuario:", error);

          return done(error, false, {
            message: "Error interno del servidor",
          });

        }
      }
    )
  );

  passport.use(
    "login",

    new LocalStrategy(
      {
        usernameField: "email",
        passwordField: "password",
      },

      async (email, password, done) => {

        try {

          const user = await User.findOne({
            email,
          });

          if (!user) {

            return done(null, false, {
              message: "No existe usuario con ese correo",
            });

          }

          const isPasswordValid = await comparePassword(
            password,
            user.password
          );

          if (!isPasswordValid) {

            return done(null, false, {
              message: "La contraseña es incorrecta",
            });

          }

          const userForToken = {
            _id: user._id,
            email: user.email,
            name: user.name,
            role: user.role,
          };

          return done(null, userForToken);

        } catch (error) {

          console.error("Error al iniciar sesión:", error);

          return done(error, false, {
            message: "Error interno del servidor",
          });

        }
      }
    )
  );

 /*
  passport.use(
   "github",

    new GithubStrategy(
      {
        clientID: process.env.GITHUB_CLIENT_ID,
        clientSecret: process.env.GITHUB_CLIENT_SECRET,
       callbackURL: "/api/users/github/callback",
      },

     async (accessToken, refreshToken, profile, done) => {

       try {

         return done(null, profile);

        } catch (error) {

         return done(error, false);

       }
     }
    )
 );
 */
};
