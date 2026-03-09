const UserService = require('../services/user.service')

class UserController {
	async get(req,res) {
		try { 
			const result = await UserService.get({id: req.params.id})

			if (!result.success) {
				return res.status(404).json(result)
			}

			res.status(200).json(result)
		} catch (err) {
			return res.status(500).json({
				success: false,
				error: `Server error: ${err.message}`
			})
		}
	}
	async delete(req,res) {
		try { 
			const result = await UserService.delete({id: req.params.id})

			if (!result.success) {
				return res.status(404).json(result)
			}

			res.status(200).json(result)
		} catch (err) {
			return res.status(500).json({
				success: false,
				error: `Server error: ${err.message}`
			})
		}
	}
	async post(req,res) {
		try { 
			const result = await UserService.post(req.body)

			if (!result.success) {
				return res.status(404).json(result)
			}

			res.status(200).json(result)
		} catch (err) {
			return res.status(500).json({
				success: false,
				error: `Server error: ${err.message}`
			})
		}
	}
	async patch(req, res) {
		try {
			const result = await UserService.patch(req.params.id, req.body)

			if (!result.success) {
				return res.status(404).json(result)
			}

			res.status(200).json(result)
		} catch (err) {
			return res.status(500).json({
				success: false,
				error: `Server error: ${err.message}`
			})
		}
	}
}

module.exports = new UserController()
