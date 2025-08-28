import { User } from "~~/server/models/user.model";
import mongoose from "mongoose";

export default defineEventHandler(async (event) => {
    const body = await readBody(event);

    try {
      await mongoose.connect("mongodb://localhost:27017/Auth");
      
      const user = new User({
        name: body.name,
        email: body.email,
        password: body.password
      })
      await user.save();
      return user;
      
      // const user = await User.findOne({email:body.email});
      //   if (user){
      //     if(user.password==body.password){
      //       return user;
      //     }
      //   }
      } catch (e) {
        console.error(e);
      }

  return null;
});
