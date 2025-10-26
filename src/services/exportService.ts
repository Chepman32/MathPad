import RNFS from 'react-native-fs';
import Share from 'react-native-share';
import {Equation, ExportFormat, ExportOptions} from '@/types';
import {MathSolver} from './mathSolver';

export class ExportService {
  /**
   * Exports an equation to the specified format
   */
  static async export(equation: Equation, options: ExportOptions): Promise<void> {
    switch (options.format) {
      case 'latex':
        return this.exportLatex(equation, options);
      case 'text':
        return this.exportText(equation, options);
      case 'png':
        return this.exportImage(equation, options);
      case 'pdf':
        return this.exportPDF(equation, options);
      default:
        throw new Error(`Unsupported export format: ${options.format}`);
    }
  }

  /**
   * Export as LaTeX
   */
  private static async exportLatex(equation: Equation, options: ExportOptions): Promise<void> {
    let content = `\\documentclass{article}\n\\usepackage{amsmath}\n\\begin{document}\n\n`;

    content += `\\section*{${equation.expression}}\n\n`;
    content += `$$${equation.recognizedLatex}$$\n\n`;

    if (options.includeSteps && equation.solution) {
      content += `\\subsection*{Solution Steps}\n\n`;
      equation.solution.forEach(step => {
        content += `\\textbf{Step ${step.stepNumber}}: ${step.explanation}\n\n`;
        content += `$$${step.latex}$$\n\n`;
      });
    }

    content += `\\end{document}`;

    const filePath = `${RNFS.DocumentDirectoryPath}/${equation.id}.tex`;
    await RNFS.writeFile(filePath, content, 'utf8');

    await Share.open({
      url: `file://${filePath}`,
      type: 'text/plain',
      title: 'Export LaTeX',
    });
  }

  /**
   * Export as plain text
   */
  private static async exportText(equation: Equation, options: ExportOptions): Promise<void> {
    let content = `MathPad Export\n===============\n\n`;
    content += `Expression: ${equation.expression}\n\n`;

    if (options.includeSteps && equation.solution) {
      content += `Solution Steps:\n`;
      equation.solution.forEach(step => {
        content += `\nStep ${step.stepNumber}: ${step.explanation}\n`;
        content += `${step.expression}\n`;
      });
    }

    content += `\nCreated: ${equation.createdAt.toLocaleDateString()}\n`;

    const filePath = `${RNFS.DocumentDirectoryPath}/${equation.id}.txt`;
    await RNFS.writeFile(filePath, content, 'utf8');

    await Share.open({
      url: `file://${filePath}`,
      type: 'text/plain',
      title: 'Export Text',
    });
  }

  /**
   * Export as image (PNG)
   */
  private static async exportImage(equation: Equation, options: ExportOptions): Promise<void> {
    // This would require canvas-to-image conversion
    // Implementation depends on react-native-view-shot or similar
    throw new Error('Image export not yet implemented');
  }

  /**
   * Export as PDF
   */
  private static async exportPDF(equation: Equation, options: ExportOptions): Promise<void> {
    // This would require PDF generation library
    // Implementation depends on react-native-pdf-lib or similar
    throw new Error('PDF export not yet implemented');
  }

  /**
   * Batch export multiple equations
   */
  static async exportBatch(
    equations: Equation[],
    format: ExportFormat,
    options: ExportOptions,
  ): Promise<void> {
    for (const equation of equations) {
      await this.export(equation, {...options, format});
    }
  }
}
