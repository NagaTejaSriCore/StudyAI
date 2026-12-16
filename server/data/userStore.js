
const users = [];

let nextUserId = 1;

// Register a new user
const createUser = (userData) => {
    const newUser = {
        id: nextUserId++,
        name: userData.name,
        email: userData.email.toLowerCase().trim(),
        password: userData.password,
        createdAt: new Date()
    };

    users.push(newUser);

    return { ...newUser };
};

// Find user using email
const findUserByEmail = (email) => {
    return users.find(
        user => user.email === email.toLowerCase().trim()
    ) || null;
};

// Find user using ID
const findUserById = (id) => {
    const user = users.find(user => user.id === Number(id));

    return user || null;
};

module.exports = {
    createUser,
    findUserByEmail,
    findUserById
};
