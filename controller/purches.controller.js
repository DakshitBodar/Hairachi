const Admin = require("../model/admin.model");
const Purches = require("../model/purches.model");
const Commission = require("../model/commission.model");

exports.purchesProduct = async (req, res) => {
    try {
        const { userId, amount } = req.body;

        const buyer = await Admin.findById(userId);

        if (!buyer) {
            return res.status(404).json({ message: "Buyer Not Found", });
        }

        const purches = await Purches.create({
            userId,
            amount,
        });

        const commissions = [];

        if (buyer.adminId) {

            const parent = await Admin.findById(buyer.adminId);

            if (parent) {
                
                const parentCommission = (amount * 10) / 100;

                const parentData = await Commission.create({
                    purchesId: purches._id,
                    receiverId: parent._id,
                    percentage: 10,
                    amount: parentCommission,
                });

                commissions.push({
                    commissionId: parentData._id,
                    receiver: parent.adminName,
                    percentage: 10,
                    amount: parentCommission,
                });

                if (parent.adminId) {
                    const grandParent = await Admin.findById(parent.adminId);

                    if (grandParent) {
                        const grandCommission = (amount * 5) / 100;

                        const grandData = await Commission.create({
                            purchesId: purches._id,
                            receiverId: grandParent._id,
                            percentage: 5,
                            amount: grandCommission,
                        });

                        commissions.push({
                            commissionId: grandData._id,
                            receiver: grandParent.adminName,
                            percentage: 5,
                            amount: grandCommission,
                        });
                    }
                }
            }
        }


        res.status(201).json({ success: true, buyer: buyer.name, purchaseAmount: amount, commissions });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error", err: error.message })
    }
}

exports.Commissions = async (req, res) => {
    try {
        let commission = await Commission.find().populate('receiverId', 'adminName email').populate('purchesId');

        return res.status(200).json({ commission });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error", err: error.message })
    }
}