export interface ShapeFile {
    id: string;
    name: string;
    type: 'DBF' | 'TIF' | 'SHP' | 'ZIP'; // SHP/ZIP usually for Vector
    size: string;
    uploadDate: Date;
    description?: string;
}

export const MOCK_FILES: ShapeFile[] = [
    {
        id: '1',
        name: 'Tanzania_Regions_2025.shp',
        type: 'SHP',
        size: '12.5 MB',
        uploadDate: new Date('2025-01-15'),
        description: 'Vector shapefile containing regional boundaries of Tanzania.'
    },
    {
        id: '2',
        name: 'Dar_es_Salaam_Roads.dbf',
        type: 'DBF',
        size: '4.2 MB',
        uploadDate: new Date('2025-02-01'),
        description: 'Attribute data for road network in Dar es Salaam.'
    },
    {
        id: '3',
        name: 'Kilimanjaro_Elevation.tif',
        type: 'TIF',
        size: '150 MB',
        uploadDate: new Date('2025-01-20'),
        description: 'Raster elevation model of Mount Kilimanjaro region.'
    },
    {
        id: '4',
        name: 'Serengeti_Wildlife_Zones.zip',
        type: 'ZIP',
        size: '45 MB',
        uploadDate: new Date('2025-02-05'),
        description: 'Compressed vector data for wildlife conservation zones.'
    },
    {
        id: '5',
        name: 'Dodoma_Land_Use.dbf',
        type: 'DBF',
        size: '2.1 MB',
        uploadDate: new Date('2025-02-08'),
        description: 'Land use attributes for Dodoma capital city.'
    },
    {
        id: '6',
        name: 'Lake_Victoria_Depth_Chart.tif',
        type: 'TIF',
        size: '89 MB',
        uploadDate: new Date('2025-01-10'),
        description: 'Bathymetric raster data for Lake Victoria.'
    }
];
