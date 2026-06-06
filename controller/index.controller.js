const Admin = require("../model/admin.model");
const bcrypt = require('bcrypt');

exports.addAdmin = async (req, res) => {
    try {
        let hashPassword = await bcrypt.hash(req.body.password, 10);

        let admin = await Admin.create({
            ...req.body,
            password: hashPassword
        })
        return res.status(201).json({ message: 'Admin Added Success' });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error", err: error.message })
    }
}

exports.viewAdmin = async (req, res) => {
    try {
        let admin = await Admin.find().populate("adminId", "adminName");

        return res.status(200).json({ message: ' Admins ', admin });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error", err: error.message });
    }
}

exports.viewHierarchy = async (req, res) => {
    try {
        const admins = await Admin.find();

        const result = [];

        for (let admin of admins) {
            const children = admins.filter(
                (item) =>
                    item.adminId &&
                    item.adminId.toString() === admin._id.toString()
            );

            result.push({
                adminName: admin.adminName,
                adminId: admin._id,
                children,
            });
        }

        res.status(200).json({ result });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error", err: error.message });
    }
};