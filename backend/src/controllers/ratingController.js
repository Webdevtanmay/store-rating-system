const prisma = require("../config/prisma");

const addRating = async (req, res) => {
  try {

    const { storeId, rating } = req.body;

    const userId = req.user.id;

    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5"
      });
    }

    const existingRating =
      await prisma.rating.findFirst({
        where: {
          userId,
          storeId
        }
      });

    if (existingRating) {
      return res.status(400).json({
        success: false,
        message: "You already rated this store"
      });
    }

    const newRating =
      await prisma.rating.create({
        data: {
          rating,
          userId,
          storeId
        }
      });

    res.status(201).json({
      success: true,
      message: "Rating Added Successfully",
      newRating
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }
};

const updateRating = async (req, res) => {
  try {
    const { storeId, rating } = req.body;
    const userId = req.user.id;

    const ratingVal = parseInt(rating);

    // Look for this rating using the compound unique constraint
    const existingRating = await prisma.rating.findUnique({
      where: {
        userId_storeId: {
          userId,
          storeId: parseInt(storeId),
        },
      },
    });

    if (!existingRating) {
      return res.status(404).json({
        success: false,
        message: "Rating not found. Submit a rating first.",
      });
    }

    const updated = await prisma.rating.update({
      where: {
        userId_storeId: {
          userId,
          storeId: parseInt(storeId),
        },
      },
      data: {
        rating: ratingVal,
      },
    });

    res.status(200).json({
      success: true,
      message: "Rating Updated Successfully",
      rating: updated,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  addRating,
  updateRating,
};