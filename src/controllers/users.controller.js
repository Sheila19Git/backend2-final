import User from "../models/user.model.js";
import { generateToken } from "../utils/jsonwebtoken.js";

export const getUsers = async (req, res) => {

  try {

    const users = await User.find();

    res.json(users);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

export const registerUser = async (req, res) => {

  return res.status(201).json({
    message: "Usuario registrado exitosamente",
  });

};

export const loginUser = async (req, res) => {

  const token = generateToken(req.user);

  res.cookie("token", token, {
    httpOnly: true,
    maxAge: 3600000,
  });

  return res.status(200).json({
    message: "Usuario logueado correctamente",
    token,
  });

};

export const failRegister = (req, res) => {

  res.status(400).json({
    message: "Error al registrar usuario",
  });

};

export const failLogin = (req, res) => {

  res.status(400).json({
    message: "Error al iniciar sesión",
  });

};

export const logoutUser = (req, res) => {

  res.clearCookie("token");

  res.json({
    message: "Usuario deslogueado correctamente",
  });

};

export const currentUser = (req, res) => {

  res.json(req.user);

};