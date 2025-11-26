
module.exports = (() => {
  const externalApiMethods = require("../apiMethods/externalApiMethods");


  return {
 
    machineSensor: (req, res) => externalApiMethods.machinesensorSave(req.body, res),
   machineSensorupdate: (req, res) => externalApiMethods.machinesensorUpdate(req.body, res),
      machinesensorlist: (req, res) => externalApiMethods.machinesensorList(req.body, res),
      globalDelete: (req, res) => externalApiMethods.deleteGlobally(req.body, res),
  cooisOperation: (req, res) => externalApiMethods.getProductionPlanning(req.body, res),

  ppSave: (req, res) => externalApiMethods.productionPlanningSave(req, res),
    cottonstockSave: (req, res) => externalApiMethods.cottonstockentrySave(req, res),
  };
})();
