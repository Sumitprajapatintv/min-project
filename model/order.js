const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  itemName:{
    type: String
  },
  quantity:{
    type:Number
  },
  status:{
    type: String,
    enum: ['CREATED', 'CONFIRMED', 'CANCELLED'],
    default:"CREATED" // Allowed values
  },
  isDeleted:{
    type:Boolean,
    default:false
  }
},{
  timestamps: true
});

const Order = mongoose.model('Order', orderSchema);

module.exports = Order;