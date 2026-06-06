const prisma = require("../config/prisma");

const getStores = async (req, res) => {
  try {
    const userId = req.user.id;
    const { search, sortBy, sortOrder = "asc", page = 1, limit = 10 } = req.query;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    // Filter by name or address
    const where = {};
    if (search) {
      where.OR = [
        { name: { contains: search } },
        { address: { contains: search } },
      ];
    }

    // Determine sorting criteria
    let orderBy = {};
    if (sortBy && ["name", "email", "address"].includes(sortBy)) {
      orderBy[sortBy] = sortOrder === "desc" ? "desc" : "asc";
    } else {
      orderBy["name"] = "asc"; // Default sort
    }

    // Fetch stores count
    const totalStores = await prisma.store.count({ where });

    // Fetch stores with their ratings
    const stores = await prisma.store.findMany({
      where,
      orderBy,
      skip,
      take: limitNum,
      include: {
        ratings: {
          select: {
            rating: true,
            userId: true,
          },
        },
      },
    });

    // Format response to calculate overall rating and current user rating
    const formattedStores = stores.map((store) => {
      const ratings = store.ratings || [];
      const totalRatings = ratings.length;
      
      const overallRating =
        totalRatings === 0
          ? 0
          : parseFloat(
              (
                ratings.reduce((sum, r) => sum + r.rating, 0) / totalRatings
              ).toFixed(2)
            );

      const userRatingObj = ratings.find((r) => r.userId === userId);
      const currentUserRating = userRatingObj ? userRatingObj.rating : null;

      return {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        ownerId: store.ownerId,
        createdAt: store.createdAt,
        updatedAt: store.updatedAt,
        overallRating,
        currentUserRating,
      };
    });

    res.status(200).json({
      success: true,
      stores: formattedStores,
      pagination: {
        total: totalStores,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(totalStores / limitNum),
      },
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
  getStores,
};
