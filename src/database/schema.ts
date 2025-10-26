import {appSchema, tableSchema} from '@nozbe/watermelondb';

export const schema = appSchema({
  version: 1,
  tables: [
    tableSchema({
      name: 'equations',
      columns: [
        {name: 'expression', type: 'string'},
        {name: 'raw_strokes', type: 'string'}, // JSON
        {name: 'recognized_latex', type: 'string'},
        {name: 'solution', type: 'string'}, // JSON
        {name: 'graph', type: 'string', isOptional: true}, // JSON
        {name: 'tags', type: 'string'}, // JSON array
        {name: 'is_favorite', type: 'boolean'},
        {name: 'category_id', type: 'string', isOptional: true},
        {name: 'created_at', type: 'number'},
        {name: 'updated_at', type: 'number'},
      ],
    }),
    tableSchema({
      name: 'sessions',
      columns: [
        {name: 'title', type: 'string'},
        {name: 'equation_ids', type: 'string'}, // JSON array
        {name: 'thumbnail', type: 'string', isOptional: true},
        {name: 'created_at', type: 'number'},
        {name: 'updated_at', type: 'number'},
      ],
    }),
    tableSchema({
      name: 'categories',
      columns: [
        {name: 'name', type: 'string'},
        {name: 'color', type: 'string'},
        {name: 'icon', type: 'string'},
        {name: 'created_at', type: 'number'},
      ],
    }),
  ],
});
