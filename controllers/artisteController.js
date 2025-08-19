// IMPORT MODEL
const artisteModel = require('../models/artiste')

// CREATE AN ARTISTE

exports.createArtiste = async (req, res) => {

    try {
        const { name, gender, genre, is_married, country, record_label } = req.body;

        const newArtiste = await artisteModel.create({
            name,
            gender,
            genre,
            record_label,
            is_married,
            country
        });

        // SEND A SUCCESS RESPONSE

        res.status(201).json({
            message: 'Created successfully',
            data: newArtiste
        })

    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
};

// READ:GET ALL ARTISTE
exports.getAllArtiste = async (req, res) => {
    try {
        // FIND ALL ARTISTES IN THE DATATBASE
        const getAllArtistes = await artisteModel.findAll()

        // SEND A SUCCESS RESPONSE
        res.status(200).json({
            message: 'All artistes in our database',
            data: getAllArtistes
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

exports.getOneArtiste = async (req, res) => {
    try {
        // EXTRACT THE ID FROM PARAMS
        const { id } = req.params;
        // FIND THE ARTISTE WITH THE CORRESPONDING ID
        const Artiste = await artisteModel.findByPk(id);
        if (!Artiste) {
            res.status(404).json({
                message: `Artiste with ID: ${id} not Found`
            })
        }

        // SEND A SUCCESS RESPONSE
        res.status(200).json({
            message: 'Artiste Found',
            data: Artiste
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

// UPDATE AN ARTISTE'S DETAILS

exports.updateArtiste = async (req, res) => {
    try {
        const { id } = req.params;
        const Artiste = await artisteModel.findByPk(id);
        if (!Artiste) {
            res.status(404).json({
                message: `Artiste with ID: ${id} not Found`
            })
        } else {
            const { name, gender, genre, is_married, country, record_label } = req.body;

            const updateArtiste = await Artiste.update({
                name,
                gender,
                genre,
                record_label,
                is_married,
                country
            });
            res.status(200).json({
                message: `Artiste updated successfully`,
                data: updateArtiste
            })
        }
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

exports.deleteOneArtiste = async (req, res) => {
    try {
        // EXTRACT THE ID FROM PARAMS
        const { id } = req.params;
        // FIND THE ARTISTE WITH THE CORRESPONDING ID
        const Artiste = await artisteModel.findByPk(id);
        if (!Artiste) {
            res.status(404).json({
                message: `Artiste with ID: ${id} not Found`
            })
        }

      const deleteOneArtiste = await Artiste.destroy(id);
        res.status(200).json({
            message: 'Artiste Deleted Successfully',
            data: Artiste
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}