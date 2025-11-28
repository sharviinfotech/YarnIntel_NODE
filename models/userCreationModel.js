const mongoose = require('mongoose');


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
     itemUniqueId: {
        type: String,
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




// cotton stock entry count

const cottonstockentrycreation = mongoose.model('CottonStockEntrycreation', cottonstockentrySchema);
const cottonstockentrycount = mongoose.model('CottonStockEntryCount',cottonstockentryCountSchema);



// Export as an object
module.exports = {cottonstockentrycreation,cottonstockentrycount };
