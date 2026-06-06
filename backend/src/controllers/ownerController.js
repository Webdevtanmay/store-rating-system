const prisma = require("../config/prisma");

const getStoreDashboard = async (req, res) => {

  try {

    const ownerId = req.user.id;

    const store = await prisma.store.findFirst({
      where: {
        ownerId
      },
      include: {
        ratings: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true
              }
            }
          }
        }
      }
    });

    if (!store) {
      return res.status(404).json({
        success:false,
        message:"Store Not Found"
      });
    }

    const totalRatings =
      store.ratings.length;

    const averageRating =
      totalRatings === 0
      ? 0
      : (
          store.ratings.reduce(
            (sum,r)=>sum+r.rating,
            0
          ) / totalRatings
        );

    res.json({
      success:true,
      storeName:store.name,
      averageRating,
      ratings:store.ratings
    });

  } catch(error){

    console.log(error);

    res.status(500).json({
      success:false,
      message:"Server Error"
    });

  }

};

module.exports = {
  getStoreDashboard
};