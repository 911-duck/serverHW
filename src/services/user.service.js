const User = require('../models/user.model')

class UserService {
	async get(obj){
		try {
			let user = await User.find()
			if(obj.id) user = await User.findById(obj["id"])

			if (!user) {
				return {
					success: false,
					error: 'user not found'
				}
			}

			return {
				success: true,
				data: user
			}
		} catch (error) {
			return {
				success: false,
				error: error.message
			}
		}
	}
	async delete(obj){
		try {
			let user = await User.findByIdAndDelete(obj["id"])

			if (!user) {
				return {
					success: false,
					error: 'user not found'
				}
			}

			return {
				success: true,
				data: user
			}
		} catch (error) {
			return {
				success: false,
				error: error.message
			}
		}
	}
	async post(obj){
		try {
			const user = await User.create(obj)

			return {
				success: true,
				data: user
			}
		} catch (error) {
			return {
				success: false,
				error: error.message
			}
		}
	}
	async patch(id, updatedData) {
		try {
			const user = await User.findByIdAndUpdate(id, updatedData)

			if (!user) {
				return {
					success: false,
					error: 'user not found'
				}
			}

			return {
				success: true,
				data: user
			}
		} catch (error) {
			return {
				success: false,
				error: error.message
			}
		}
	}
}

module.exports = new UserService()
