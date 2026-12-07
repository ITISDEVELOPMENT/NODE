// Règles métier des inspections.
// Les champs, l'UUID, la date et l'état de la colonie sont vérifiés par inspectionSchema.

import { ValidationError } from "../errors.js";

export function createInspectionsService({ hivesService, inspectionsRepository }) {
  return {
    async listInspections(user, hiveId) {
      const hive = await hivesService.getHive(user, hiveId);
      return inspectionsRepository.findByHive(hive.id);
    },

    async addInspection(user, hiveId, body) {
      const hive = await hivesService.getHive(user, hiveId);

      if (body.hive_id !== undefined && body.hive_id !== hive.id) {
        throw new ValidationError(`Le hive_id ${body.hive_id} ne correspond pas à la ruche ${hive.id}.`);
      }

      // L'auteur n'est jamais lu dans le corps : c'est l'utilisateur du jeton.
      // created_at est l'heure d'arrivée sur le serveur : ici, new Date() est le bon choix.
      const inspection = {
        id: body.id,
        hive_id: hive.id,
        author_id: user.id,
        inspected_at: body.inspected_at,
        colony_status: body.colony_status,
        queen_present: body.queen_present ?? null,
        observations: body.observations ?? null,
        created_at: new Date().toISOString(),
      };

      return inspectionsRepository.add(inspection);
    },
  };
}
