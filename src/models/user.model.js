const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
	name: {
		type: String,
		trim: true,
		minlength: [3, 'Title must be at least 3 characters long'],
		maxlength: [40, 'Title cannot exceed 40 characters']
	},
	comments: {
		type: String,
		trim: true,
		minlength: [3, 'Title must be at least 3 characters long'],
		maxlength: [40, 'Title cannot exceed 40 characters']
	},
	team: {
		type: String,
		trim: true,
		maxlength: [100, 'Description cannot exceed 100 characters']
	},
	rating: {
		type: Number,
		default: 0
	},
	wins: {
		type: Number,
		default: 0
	},
	losses: {
		type: Number,
		default: 0
	},
	team: {
		type: String,
		default: 'medium',
		enum: ['green', 'blue', 'black']
	}
})

const user = mongoose.model('users', userSchema)

module.exports = user
