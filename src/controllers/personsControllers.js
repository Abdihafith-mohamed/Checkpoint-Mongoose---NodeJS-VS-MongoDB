import Person from "../models/Persons.js"

export const getAllPersons = async (req, res) => {
    try{
        const persons = await Person.find()
        res.status(200).json(persons);
    }catch (error){
        console.error("error in getAllPersons controller");
        res.status(500).json({ message: "internal server error" });
    }
};


export const getPersonById =  async (req, res) =>{
    try{
        const person = await Person.findById(req.params.id);
        if(!person) return res.status(404).json({message: "Person not found"}) 
      res.status(200).json(person)
    }catch(error){
        console.error("error in getPesronById controller");
    res.status(500).json({ message: "internal server error" });
    }
};

export const createPerson =  async (req, res) =>{
    try{
        const { name, age, favoriteFoods } = req.body
        const person = new Person({name, age, favoriteFoods});

        const createdPerson = await person.save();
        res.status(201).json(createdPerson)

    }catch(error){
        console.error("error in createPerson controller");
    res.status(500).json({ message: "internal server error" });
    }
};

export const updatePerson = async (req, res) => {
    try{
        const { name, age, favoriteFoods } = req.body;
        const updatedPerson = await User.findByIdAndUpdate(req.params.id, {name, age, favoriteFoods}, {
      new: true
    });
    if(!updatedPerson) return res.status(404).json({message:"Person not found"})
    res.status(200).json(updatedPerson);

    }catch(error){
        console.error("error in updatePerson controller");
    res.status(500).json({ message: "internal server error" });
    }
};

export const deletePerson = async (req, res) =>{
    try{
        const deletedPerson = await Person.findByIdAndDelete(req.params.id)
        if(!deletedPerson) return res.status(404).json({message:"Person not found"});
    res.status(200).json({message:"Person deleted successfully"})
    }catch(error){
        console.error("error in deletePerson controller");
    res.status(500).json({ message: "internal server error" });
    }
};