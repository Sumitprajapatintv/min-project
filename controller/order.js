const OrderModel = require('../model/order')
// Create and Save a new user
exports.create = async (req, res) => {

    const order = new OrderModel({
        itemName: req.body.itemName,
        quantity: req.body.quantity,
        status: req.body.status,
    });

    await order.save().then(data => {
        res.send({
            message: "Order created successfully!!",
            user: data
        });
    }).catch(err => {
        res.status(500).send({
            message: err.message || "Some error occurred while creating order"
        });
    });
};
// Retrieve all users from the database.
exports.findAll = async (req, res) => {
    try {
        const order = await OrderModel.find();
        res.status(200).json(order);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};
// Find a single User with an id
exports.findOne = async (req, res) => {
    try {
        const order = await OrderModel.findById(req.params.id);
        res.status(200).json(order);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};
// Update a user by the id in the request
exports.update = async (req, res) => {
    if (!req.body) {
        res.status(400).send({
            message: "Data to update can not be empty!"
        });
    }

    const id = req.params.id;
    const order = await OrderModel.findById(req.params.id);
    if (req?.body?.makeOrder == "CONFIRMED") {
        if (order.status == "CREATED") {
            await OrderModel.findByIdAndUpdate(id, { status: "CONFIRMED" }, { useFindAndModify: false }).then(data => {
                if (!data) {
                    res.status(404).send({
                        message: `Order not found.`
                    });
                } else {
                    res.send({ message: "Order confirmed successfully." })
                }
            }).catch(err => {
                res.status(500).send({
                    message: err.message
                });
            });
        }
        else {
            res.status(400).send({
                message: `ORDER is already updated`
            });
        }
    }
    else if(req?.body?.makeOrder == "CANCELLED")
    {
          if (order.status == "CREATED") {
            await OrderModel.findByIdAndUpdate(id, { status: "CANCELLED" }, { useFindAndModify: false }).then(data => {
                if (!data) {
                    res.status(404).send({
                        message: `Order not found.`
                    });
                } else {
                    res.send({ message: "Order cancelled successfully." })
                }
            }).catch(err => {
                res.status(500).send({
                    message: err.message
                });
            });
        }
        else {
            res.status(400).send({
                message: `ORDER is Confirmed or already cancelled`
            });
        }
    }



};
// Delete a user with the specified id in the request
exports.destroy = async (req, res) => {
    await OrderModel.findByIdAndUpdate(req.params.id, { isDeleted: true }, { useFindAndModify: false }).then(data => {
                if (!data) {
                    res.status(404).send({
                        message: `Order not found.`
                    });
                } else {
                    res.send({ message: "Order Deleted successfully." })
                }
            }).catch(err => {
                res.status(500).send({
                    message: err.message
                });
            });
};