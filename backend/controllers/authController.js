const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

const registerUser = async (req, res) => {
    const { nombre, correo, password, rol } = req.body;

    if (!nombre || !correo || !password) {
        return res.status(400).json({ message: 'Por favor rellene todos los campos' });
    }

    const userExists = await User.findOne({ correo });

    if (userExists) {
        return res.status(400).json({ message: 'El usuario ya existe' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
        nombre,
        correo,
        password: hashedPassword,
        rol: rol || 'user'
    });

    if (user) {
        res.status(201).json({
            _id: user.id,
            nombre: user.nombre,
            correo: user.correo,
            creditos: user.creditos,
            rol: user.rol,
            token: generateToken(user.id),
        });
    } else {
        res.status(400).json({ message: 'Datos de usuario inválidos' });
    }
};

const loginUser = async (req, res) => {
    const { correo, password } = req.body;

    const user = await User.findOne({ correo });

    if (user && (await bcrypt.compare(password, user.password))) {
        res.json({
            _id: user.id,
            nombre: user.nombre,
            correo: user.correo,
            creditos: user.creditos,
            rol: user.rol,
            token: generateToken(user.id),
        });
    } else {
        res.status(401).json({ message: 'Credenciales inválidas' });
    }
};

const getMe = async (req, res) => {
    res.status(200).json(req.user);
};

module.exports = {
    registerUser,
    loginUser,
    getMe,
};
