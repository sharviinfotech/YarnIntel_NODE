const mongoose = require('mongoose');

const machinesensorCountSchema = new mongoose.Schema({
    name: {
        type: String,
        required: false,
        unique: true,
    },

    value: {
        type: Number,
        default: 800,
    },
});
const machinesensorSchema = new mongoose.Schema({
    
    machinesensorUniqueId: {
        type: Number,
        required: true,
        unique: true
    },
    machine: {
        type: String,
        required: true,
    },
    sensor: {
        type: String,
        required: true,
    },
    
});

const productionPlaningCountSchema = new mongoose.Schema({
    name: {
        type: String,
        required: false,
        unique: true,
    },

    value: {
        type: Number,
        default: 800,
    },
});
const productionPlanningSchema = new mongoose.Schema({
    
    productionPlanningUniqueId: {
        type: Number,
        required: true,
        unique: true
    },
    productionOrderNumber: {
        type: Number,
        required: true,
    },
    activity: {
        type: Number,
        required: true,
    },
      productName: {
        type: String,
        required: true,
    },
        productDes: {
        type: String,
        required: true,
    },
        workCenterOrMachine: {
        type: String,
        required: true,
    },
      sensor: {
        type: Number,
        required: true,
    },
       operationDes: {
        type: String,
        required: true,
    },
       quantity: {
        type: Number,
        required: true,
    },
       unit: {
        type: String,
        required: true,
    },
       startDate: {
        type: String,
        required: true,
    },
      endDate: {
        type: String,
        required: true,
    },
      shifts: {
        type: String,
        required: true,
    },
      supervisorName: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        required: true,
    },
     createdDateAndTime: {
        type: String,
        required: true,
    },
     createdUser: {
        type: String,
        required: true,
    },
    selected:{
        type:Boolean,
        required: true,
    }

    
});
const cottonstockentryCountSchema = new mongoose.Schema({
    name: {
        type: String,
        required: false,
        unique: true,
    },

    value: {
        type: Number,
        default: 800,
    },
});
const cottonstockentrySchema = new mongoose.Schema({
    
    cottonstockentryUniqueId: {
        type: Number,
        required: true,
        unique: true
    },
    NatureofTransaction: {
        type: Number,
        required: true,
    },
    CompanyName: {
        type: Number,
        required: true,
    },
      Postingdate: {
        type: String,
        required: true,
    },
        productCode: {
        type: String,
        required: true,
    },
        productName: {
        type: String,
        required: true,
    },
      StationName: {
        type: Number,
        required: true,
    },
       SLock: {
        type: String,
        required: true,
    },
       quantity: {
        type: Number,
        required: true,
    },
       value: {
        type: String,
        required: true,
    },
       Lot: {
        type: String,
        required: true,
    },
      sci: {
        type: String,
        required: true,
    },
      micff: {
        type: String,
        required: true,
    },
    mat: {
        type: String,
        required: true,
    },
     len: {
        type: String,
        required: true,
    },
     unf: {
        type: String,
        required: true,
    },
    sfi:{
        type: String,
        required: true,
    },
     str:{
        type: String,
        required: true,
    },
     elg:{
        type: String,
        required: true,
    },
     rd:{
        type: String,
        required: true,
    },
     b:{
        type: String,
        required: true,
    },
     trash:{
        type: String,
        required: true,
    },
     moisture:{
        type: String,
        required: true,
    },
     neps_t:{
        type: String,
        required: true,
    },
     bales:{
        type: String,
        required: true,
    },
     kgs:{
        type: String,
        required: true,
    },
     uom:{
        type: String,
        required: true,
    }

    
});


const machinesensor = mongoose.model('machineSensor', machinesensorSchema);
const machinesensorcount = mongoose.model('machineSensorCount',machinesensorCountSchema)
// pp
const ppSchema = mongoose.model('ProductionPlaning', productionPlanningSchema);
const ppcount = mongoose.model('productionPlaningPCount',productionPlaningCountSchema)

// cotton stock entry count

const cottonstockentrycreation = mongoose.model('CottonStockEntrycreation', cottonstockentrySchema);
const cottonstockentrycount = mongoose.model('CottonStockEntryCount',cottonstockentryCountSchema);



// Export as an object
module.exports = {machinesensor,machinesensorcount,ppSchema,ppcount,cottonstockentrycreation,cottonstockentrycount };
