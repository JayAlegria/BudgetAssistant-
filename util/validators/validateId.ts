export const isNotValidID = (userId: string) => {
   return !/^[a-fA-F0-9]{24}$/.test(userId)
}