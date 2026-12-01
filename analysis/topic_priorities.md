# Topic Priority Method

Each topic receives a 0-100 preparation score. The exact computed components are stored in `data/priorities.json`.

- Historical frequency: 30%, normalized against the most frequently mapped topic.
- Historical marks: 25%, normalized against the highest attributed marks total.
- Syllabus importance: 20%, using unit teaching hours divided among that unit's listed topics, then normalized.
- Foundational importance: 15 points for concepts required by many later topics; 8 points otherwise.
- Recency: up to 10%, with a 25% reduction for each year since the latest appearance and a floor for observed older questions.

Bands: P0 = 75-100, P1 = 55-74, P2 = 35-54, P3 = 0-34.

## Highest ranked topics

| Rank | Topic | Score | Band | Evidence summary |
|---:|---|---:|---|---|
| 1 | Remote sensing principles and electromagnetic spectrum | 95 | P0 | 6 records, 2079-2081 |
| 2 | Coordinate systems, projections, and conversion | 93 | P0 | 5 records, 27.5 attributed marks |
| 3 | Vector geoprocessing and overlay | 88 | P0 | 4 records, 25 attributed marks |
| 4 | Raster local, focal, and zonal operations | 88 | P0 | 4 records, 25 attributed marks |
| 5 | GNSS and GPS principles | 78 | P0 | 4 records, repeated through 2081 |
| 6 | Vector and raster data models | 70 | P1 | 3 records, including long answers |
| 7 | Web GIS systems | 69 | P1 | Appeared in every supplied year |
| 8 | Spatial relationships and topology | 61 | P1 | One 10-mark and one 5-mark question |
| 9 | Functions and benefits of GIS | 55 | P1 | Appeared across all three years in combined questions |
| 10 | Spatial interpolation and geostatistics | 55 | P1 | Recent direct question plus foundational analysis value |

The method deliberately gives syllabus hours and foundations 35% total so the three-paper sample does not erase uncovered syllabus material.
