// app/models/refreshToken.model.js
import crypto from "crypto";

export default (sequelize, Sequelize, User) => {
  const RefreshToken = sequelize.define("refresh_tokens", {
    token: { type: Sequelize.STRING, allowNull: false, unique: true },
    expiryDate: { type: Sequelize.DATE, allowNull: false },
  });

  RefreshToken.createToken = async (user) => {
    const expiredAt = new Date();
    expiredAt.setDate(expiredAt.getDate() + 7); // 7 días

    const token = crypto.randomBytes(40).toString("hex");

    const refreshToken = await RefreshToken.create({
      token,
      userId: user.id,
      expiryDate: expiredAt,
    });

    return refreshToken.token;
  };

  RefreshToken.verifyExpiration = (tokenInstance) => {
    return tokenInstance.expiryDate.getTime() < new Date().getTime();
  };

  RefreshToken.belongsTo(User, { foreignKey: "userId" });
  User.hasMany(RefreshToken, { foreignKey: "userId", as: "refreshTokens" });

  return RefreshToken;
};
