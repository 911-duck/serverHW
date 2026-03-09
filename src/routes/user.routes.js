const express = require('express')
const router = express.Router()
const UserController = require('../controllers/user.controller')

router.get('/', UserController.get)
router.get('/:id', UserController.get)
router.delete('/:id', UserController.delete)
router.post('/', UserController.post)
router.patch('/:id', UserController.patch)

module.exports = router

/* 
    {
        "name": "Ivan",
        "team": "green",
        "rating": 1319,
        "wins": 15,
        "losses": 10
    }
*/