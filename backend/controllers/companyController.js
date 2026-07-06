const Company=require("../models/Company.js");


async function getCompanies(req,res){
  try{
    const companies=await Company.find();
    res.status(200).json(companies);
  }catch(err){
    console.log(err);
    res.status(500).json({
      message:"Could not retrieve companies list"
    });
  }
}

async function getCompanyById(req,res){
  try{
    const company=await Company.findById(req.params.id);
    if(!company){
      return res.status(404).json({
        message:"Could not find the company"
      });
    }
    res.json(company);
  }catch(err){
    console.log(err);
    res.status(500).json({
      message:"Failed to fetch the company by id"
    });
  }
}

async function createCompany(req,res){
  try{
    const company=await Company.create(req.body);
    res.status(201).json(company);

  }catch(err){
    console.log(err);
    res.status(500).json({
      message:"Failed to create a company profile"
    });
  }
}


async function updateCompany(req,res){
  try{
    const company=await Company.findByIdAndUpdate(req.params.id,req.body,{
      new:true,
      runValidators:true
    });
  if(!company){
    return res.status(404).json({
      message:"Not found"
    });
  }
    res.status(200).json(company);

  }catch(err){
    console.log(err);
    res.status(500).json({
      message:"Failed to update a company profile"
    });
  }
}

async function deleteCompany(req,res){
  try{
    const company=await Company.findByIdAndDelete(req.params.id);
    if(!company){
    return res.status(404).json({
      message:"Not found"
    });
  }
    res.status(200).json({message: "Company deleted Successfully"});

  }catch(err){
    console.log(err);
    res.status(500).json({
      message:"Failed to delete a company profile"
    });
  }
}

module.exports={
  getCompanies,getCompanyById,createCompany,updateCompany,deleteCompany
};

