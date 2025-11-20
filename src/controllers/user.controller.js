export function getUsers(req, res) {
  res.json({ message: 'Usuarios obtenidos correctamente' });
}

export function createUser(req, res) {
  res.status(201).json({
    message: 'Usuario creado correctamente (mock)',
    data: req.body,
  });
}
