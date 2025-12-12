const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    nombre: {
        type: String,
        required: true
    },
    correo: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    creditos: {
        type: Number,
        default: 0
    },
    rol: {
        type: String,
        default: 'user', // user, admin
        enum: ['user', 'admin']
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('User', userSchema);
