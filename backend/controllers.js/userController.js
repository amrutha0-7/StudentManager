import {userModel} from '../models/userModel.js'

export const getStudents = async (req,res) =>{
    try{
    const data = await userModel.find()
    res.json(data); 
    } catch(err){
        res.sendStatus(500).json({message:err.message})
    }
}


export const createStudent =  async (req,res)=>{
    try{
    const data =await userModel.create(req.body)
    res.status(201).json(data);
    console.log(req.body)
    }
    catch(err){
        res.sendStatus(500).json({message:err.message})
    }
}


export const updateStudent = async (req,res)=> {
    try{
        const data = await userModel.findByIdAndUpdate(req.params.id, req.body,{new:true,runValidators:true})
        if(!data)
        {
            return res.status(404).json({message:"Student not found"})
        }
        res.status(200).json(data) 
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
}

export const deleteStudent = async (req,res)=>{
    try{
        const data= await userModel.findByIdAndDelete(req.params.id)
        if(!data)
        {
            return res.status(404).json({message:"Student not found"})
        }
        res.status(200).json(data)
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
}