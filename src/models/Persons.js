import mongoose from "mongoose";

//creation of a schema
//creatin of a model based off of that schema

const personSchema = new mongoose.Schema(

    {
        name: 
        {
            type: String,
            required: true,
        },
        age: 
        {
          type: String,
         required: false,  

        },

        favoriteFoods: 
        {
            type: [String],
            required: true,
        }

    },

    {
      timestamps: true, //this will give you the createdAt and updatedAt  
    }
);


const Person = mongoose.model("Person", personSchema);

export default Person;