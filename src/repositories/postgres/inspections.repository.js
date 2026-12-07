export function createInspectionsRepository(pool) {
  return {
    async add(inspection) {
      // Provisoire jusqu'au TP 7 : l'auteur est le propriétaire de la ruche.
      const { rows } = await pool.query(
        `INSERT INTO inspections (id, hive_id, author_id, inspected_at, colony_status, queen_present, observations)
         VALUES ($1, $2, (SELECT owner_id FROM hives WHERE id = $2), $3, $4, $5, $6)
         RETURNING id, hive_id, inspected_at, colony_status, queen_present, observations, created_at`,
        [
          inspection.id,
          inspection.hive_id,
          inspection.inspected_at,
          inspection.colony_status,
          inspection.queen_present,
          inspection.observations,
        ],
      );
      return rows[0];
    },

    async findByHive(hiveId) {
      const { rows } = await pool.query(
        `SELECT id, hive_id, inspected_at, colony_status, queen_present, observations, created_at
         FROM inspections
         WHERE hive_id = $1
         ORDER BY inspected_at DESC`,
        [hiveId],
      );
      return rows;
    },
  };
}
