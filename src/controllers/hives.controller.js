// Contrôleur des ruches, de leurs mesures et de leurs inspections.
// Un contrôleur fait la traduction entre HTTP et le service, et rien d'autre.

export function createHivesController({ hivesService, measuresService, inspectionsService }) {
  return {
    // GET /api/hives et GET /api/hives?site_id=SN-CASA
    async listHives(req, res) {
      res.json(await hivesService.listHives(req.validated));
    },

    // GET /api/hives/:id
    async getHive(req, res) {
      res.json(await hivesService.getHive(req.params.id));
    },

    // GET /api/hives/:id/measures?limit=50&offset=0
    async listMeasures(req, res) {
      res.json(await measuresService.listMeasures(req.params.id, req.validated));
    },

    // POST /api/hives/:id/measures
    async addMeasure(req, res) {
      const measure = await measuresService.addMeasure(req.params.id, req.validated);
      res.status(201).json(measure);
    },

    // GET /api/hives/:id/inspections
    async listInspections(req, res) {
      res.json(await inspectionsService.listInspections(req.params.id));
    },

    // POST /api/hives/:id/inspections
    async addInspection(req, res) {
      const inspection = await inspectionsService.addInspection(req.params.id, req.validated);
      res.status(201).json(inspection);
    },
  };
}
