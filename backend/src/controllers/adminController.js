const prisma = require("../config/prisma");

const getDashboardStats = async (req, res) => {
  try {

    const totalUsers =
      await prisma.user.count();

    const totalStores =
      await prisma.store.count();

    const totalRatings =
      await prisma.rating.count();

    res.json({
      success: true,
      totalUsers,
      totalStores,
      totalRatings,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

const bcrypt = require("bcryptjs");

const addUser = async (req, res) => {
  try {

    const {
      name,
      email,
      password,
      address,
      role
    } = req.body;

    const allowedRoles = [
  "ADMIN",
  "USER",
  "STORE_OWNER"
];

if (!allowedRoles.includes(role)) {
  return res.status(400).json({
    success: false,
    message: "Invalid Role"
  });
}

    const existingUser =
      await prisma.user.findUnique({
        where: { email }
      });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists"
      });
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        address,
        role
      }
    });

    res.status(201).json({
      success: true,
      message: "User Added Successfully",
      user
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }
};

const addStore = async (req, res) => {
  try {

    const {
      name,
      email,
      address,
      ownerId
    } = req.body;

    const owner = await prisma.user.findUnique({
      where: {
        id: ownerId
      }
    });

    if (!owner) {
      return res.status(404).json({
        success: false,
        message: "Store Owner Not Found"
      });
    }

    if (owner.role !== "STORE_OWNER") {
      return res.status(400).json({
        success: false,
        message: "User is not a Store Owner"
      });
    }

    const store = await prisma.store.create({
      data: {
        name,
        email,
        address,
        ownerId
      }
    });

    res.status(201).json({
      success: true,
      message: "Store Added Successfully",
      store
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }
};

const getAllStores = async (req, res) => {
  try {
    const { name, email, address, sortBy, sortOrder = "asc", page = 1, limit = 10 } = req.query;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    // Filtering conditions
    const where = {};
    if (name) {
      where.name = { contains: name };
    }
    if (email) {
      where.email = { contains: email };
    }
    if (address) {
      where.address = { contains: address };
    }

    // Determine sorting criteria for db columns
    let orderBy = {};
    if (sortBy && ["name", "email", "address"].includes(sortBy)) {
      orderBy[sortBy] = sortOrder === "desc" ? "desc" : "asc";
    } else {
      orderBy["name"] = "asc"; // Default sort
    }

    const stores = await prisma.store.findMany({
      where,
      orderBy: sortBy && ["name", "email", "address"].includes(sortBy) ? orderBy : undefined,
      include: {
        owner: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        ratings: {
          select: {
            rating: true
          }
        }
      }
    });

    // Format response to calculate overall rating
    let formattedStores = stores.map((store) => {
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

      return {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        ownerId: store.ownerId,
        createdAt: store.createdAt,
        updatedAt: store.updatedAt,
        owner: store.owner,
        overallRating,
        totalRatings,
      };
    });

    // In-memory sorting for aggregated rating field
    if (sortBy === "rating") {
      formattedStores.sort((a, b) => {
        if (sortOrder === "desc") {
          return b.overallRating - a.overallRating;
        }
        return a.overallRating - b.overallRating;
      });
    }

    // In-memory pagination
    const totalStores = formattedStores.length;
    const paginatedStores = formattedStores.slice(skip, skip + limitNum);

    res.status(200).json({
      success: true,
      stores: paginatedStores,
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
      message: "Server Error"
    });

  }
};

const getAllUsers = async (req, res) => {
  try {
    const { name, email, address, role, sortBy, sortOrder = "asc", page = 1, limit = 10 } = req.query;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    // Filtering conditions
    const where = {};
    if (name) {
      where.name = { contains: name };
    }
    if (email) {
      where.email = { contains: email };
    }
    if (address) {
      where.address = { contains: address };
    }
    if (role && ["ADMIN", "USER", "STORE_OWNER"].includes(role)) {
      where.role = role;
    }

    const totalUsers = await prisma.user.count({ where });

    // Determine sorting criteria
    let orderBy = {};
    if (sortBy && ["name", "email", "address", "role"].includes(sortBy)) {
      orderBy[sortBy] = sortOrder === "desc" ? "desc" : "asc";
    } else {
      orderBy["createdAt"] = "desc";
    }

    const users = await prisma.user.findMany({
      where,
      skip,
      take: limitNum,
      select: {
        id: true,
        name: true,
        email: true,
        address: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy,
    });

    res.status(200).json({
      success: true,
      users,
      pagination: {
        total: totalUsers,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(totalUsers / limitNum),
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

const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = parseInt(id);

    if (isNaN(userId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        address: true,
        role: true,
        createdAt: true,
        updatedAt: true,
        ratings: {
          include: {
            store: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
        stores: {
          select: {
            id: true,
            name: true,
            email: true,
            address: true,
            ratings: {
              select: {
                rating: true,
              },
            },
          },
        },
      },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    let formattedUser = { ...user };
    if (user.role === "STORE_OWNER") {
      formattedUser.stores = user.stores.map((store) => {
        const ratings = store.ratings || [];
        const totalRatings = ratings.length;
        const averageRating =
          totalRatings === 0
            ? 0
            : parseFloat(
                (ratings.reduce((sum, r) => sum + r.rating, 0) / totalRatings).toFixed(2)
              );
        return {
          id: store.id,
          name: store.name,
          email: store.email,
          address: store.address,
          averageRating,
          totalRatings,
        };
      });
    }

    res.status(200).json({
      success: true,
      user: formattedUser,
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
  getDashboardStats,
  addUser,
  addStore,
  getAllStores,
  getAllUsers,
  getUserById,
};