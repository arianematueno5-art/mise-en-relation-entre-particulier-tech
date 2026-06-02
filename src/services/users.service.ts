import prisma from "../config/db";

export default class UsersService {

//   // Trouver utilisateur par email
//   static async findByEmail(email: string) {
//     return prisma.user.findUnique({
//       where: {
//         email: email.toLowerCase(),
//       },
//     });
//   }

//   // Trouver utilisateur par id
//   static async findById(id: string) {
//     return prisma.user.findUnique({
//       where: { id },
//     });
//   }

//   // Créer utilisateur
//   static async createUser(data: {
//     email: string;
//     password: string;
//     firstName?: string;
//     lastName?: string;
//   }) {
//     return prisma.user.create({
//       data: {
//         email: data.email.toLowerCase(),
//         password: data.password,
//         firstName: data.firstName,
//         lastName: data.lastName,
//       },
//     });
//   }

//   // Activer utilisateur
//   static async verifyUser(userId: string) {
//     return prisma.user.update({
//       where: { id: userId },
//       data: {
//         isVerified: true,
//       },
//     });
//   }

//   // Créer token activation
//   static async createActivationToken(data: {
//     userId: string;
//     token: string;
//     expiresAt: Date;
//   }) {
//     return prisma.activationToken.create({
//       data,
//     });
//   }

//   // Trouver token activation
//   static async findActivationToken(token: string) {
//     return prisma.activationToken.findUnique({
//       where: { token },
//       include: {
//         user: true,
//       },
//     });
//   }

//   // Marquer token utilisé
//   static async markTokenAsUsed(id: string) {
//     return prisma.activationToken.update({
//       where: { id },
//       data: {
//         used: true,
//       },
//     });
//   }

//   // Invalider anciens tokens
//   static async invalidateUserTokens(userId: string) {
//     return prisma.activationToken.updateMany({
//       where: {
//         userId,
//         used: false,
//       },
//       data: {
//         used: true,
//       },
//     });
//   }

//   // Profil utilisateur
//   static async getProfile(id: string) {
//     return prisma.user.findUnique({
//       where: { id },
//       select: {
//         id: true,
//         email: true,
//         firstName: true,
//         lastName: true,
//         isVerified: true,
//         createdAt: true,
//       },
//     });
//   }

//   // Lister tous les utilisateurs
//   static async getUsers() {
//     return prisma.user.findMany({
//       select: {
//         id: true,
//         email: true,
//         firstName: true,
//         lastName: true,
//         isVerified: true,
//         createdAt: true,
//       },
//       orderBy: { createdAt: "desc" },
//     });
//   }

//   // Mettre à jour un utilisateur
//   static async updateUser(id: string, data: { firstName?: string; lastName?: string }) {
//     return prisma.user.update({
//       where: { id },
//       data,
//       select: {
//         id: true,
//         email: true,
//         firstName: true,
//         lastName: true,
//         isVerified: true,
//         createdAt: true,
//       },
//     });
//   }


//   // Supprimer un utilisateur
//   static async deleteUser(id: string) {
//     return prisma.user.delete({
//       where: { id },
//     });
//   }
}