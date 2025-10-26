import {Model} from '@nozbe/watermelondb';
import {field, date, readonly} from '@nozbe/watermelondb/decorators';

export class EquationModel extends Model {
  static table = 'equations';

  @field('expression') expression!: string;
  @field('raw_strokes') rawStrokes!: string;
  @field('recognized_latex') recognizedLatex!: string;
  @field('solution') solution!: string;
  @field('graph') graph!: string;
  @field('tags') tags!: string;
  @field('is_favorite') isFavorite!: boolean;
  @field('category_id') categoryId!: string;
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;
}
