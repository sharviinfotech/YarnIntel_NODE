const { machinesensor, machinesensorcount, ppSchema, ppcount,  cottonstockentrycount,
  cottonstockentrycreation  } = require('../models/userCreationModel');


function getFormattedDateTime() {
  const now = new Date();

  let day = String(now.getDate()).padStart(2, '0');
  let month = String(now.getMonth() + 1).padStart(2, '0'); // Month starts from 0
  let year = now.getFullYear();

  let hours = now.getHours();
  let minutes = String(now.getMinutes()).padStart(2, '0');

  let ampm = hours >= 12 ? 'pm' : 'am';

  hours = hours % 12;
  hours = hours ? hours : 12; // handle midnight (0)

  return `${day}-${month}-${year} ${hours}:${minutes} ${ampm}`;
}
module.exports = (() => {
  const express = require('express');
  
  const router = express.Router();
  
  const axios = require("axios");
  const https = require("https");
  const config = require("../config/apiConfig");
  // Allow SAP self-signed SSL
  const sapAxios = axios.create({
    httpsAgent: new https.Agent({
      rejectUnauthorized: false
    })
  });
  const handleAxiosError = (error, functionName) => {
    console.error(`Error in ${functionName}:`, error.message);

    // Log detailed error information if available
    if (error.response) {
      console.error("Response data:", error.response.data);
      console.error("Response status:", error.response.status);
      console.error("Response headers:", error.response.headers);
    } else if (error.request) {
      console.error("Request made but no response received:", error.request);
    } else {
      console.error("Error details:", error.message);
    }

    // Return an error object to send a consistent response
    return { error: `Error processing your request in ${functionName}` };
  };



  const getAuthHeader = () => {
    if (!config.THIRD_PARTY_USERNAME || !config.THIRD_PARTY_PASSWORD) {
      throw new Error("Third-party API credentials are missing");
    }

    const credentials = `${config.THIRD_PARTY_USERNAME}:${config.THIRD_PARTY_PASSWORD}`;
    const token = Buffer.from(credentials).toString("base64");
    return `Basic ${token}`;
  };
  return {
  
   cottonstockentrySaveBakup: async (req, res) => {
    console.log("cottonstockentrySave request received");
    console.log("Request body:", req.body);
    
    try {
      // Destructure from req.body, not req
      const { 
        NatureofTransaction,
        CompanyName,
        Postingdate,
        productCode,
        productName,
        StationName,
        SLock,
        Quantity,
        value,
        Lot,
        sci,
        micff,
        mat,
        len,
        unf,
        sfi,
        str,
        elg,
        rd,
        b,
        trash,
        moisture,
        neps_t,
        bales,
        kgs,
        uom
      } = req.body;

      // Use the model directly, not this.
      const counter = await cottonstockentrycount.findOneAndUpdate(
        { name: "cottonstockentryUniqueId" },
        { $inc: { value: 1 } },
        { new: true, upsert: true, setDefaultsOnInsert: true }
      );
      
      const cottonstockentryUniqueId = counter.value;
      console.log("cottonstockentryUniqueId:", cottonstockentryUniqueId);

      // Create new document
      const Payload = new cottonstockentrycreation({
        NatureofTransaction,
        CompanyName,
        Postingdate,
        productCode,
        productName,
        StationName,
        SLock,
        Quantity,
        value,
        Lot,
        sci,
        micff,
        mat,
        len,
        unf,
        sfi,
        str,
        elg,
        rd,
        b,
        trash,
        moisture,
        neps_t,
        bales,
        kgs,
        uom,
        cottonstockentryUniqueId
      });

      // Save to database
      const storedData = await Payload.save();

      res.status(200).json({
        message: "Created Successfully",
        status: 200,
        data: storedData,
        cottonstockentryUniqueId // Fixed: was machinesensorUniqueId
      });

    } catch (error) {
      console.error("Error in cottonstockentrySave:", error);
      res.status(500).json({
        message: "Failed to Save",
        status: 500,
        error: error.message
      });
    }
  },

      cottonstockentrySave: async (req, res) => {
            try {
                const items = Array.isArray(req.body) ? req.body : [req.body];

                const invCounter = await cottonstockentrycount.findOneAndUpdate(
                    { name: "cottonstockentryUniqueId" },
                    { $inc: { value: 1 } },
                    { new: true, upsert: true, setDefaultsOnInsert: true }
                );
                const cottonstockentryUniqueId = invCounter.value;

                let results = [];

                for (let i = 0; i < items.length; i++) {

                    const itemCounter = await cottonstockentrycount.findOneAndUpdate(
                        { name: "itemUniqueId" },
                        { $inc: { value: 1 } },
                        { new: true, upsert: true, setDefaultsOnInsert: true }
                    );

                    const itemNumber = itemCounter.value;
                    const itemUniqueId = "ID" + itemNumber.toString().padStart(3, "0");

                    const payload = new cottonstockentrycreation({
                        ...items[i],
                        cottonstockentryUniqueId,  // SAME for the batch
                        itemUniqueId,     // UNIQUE for each item
                        partialDelete: ""
                    });

                    const stored = await payload.save();
                    results.push(stored);
                }

                return res.status(200).json({
                    message: "Stock Entry Created Successfully",
                    status: 200,
                    data: results,
                    cottonstockentryUniqueId
                });

            } catch (error) {
                console.error(error);
                return res.status(500).json({
                    message: "Failed to Save",
                    status: 500,
                    error: error.message
                });
            }
        },

 
   



  }




})();
