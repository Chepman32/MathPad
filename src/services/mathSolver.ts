import {create, all, MathNode} from 'mathjs';
import {SolutionStep} from '@/types';

const math = create(all);

export class MathSolver {
  /**
   * Solves a mathematical expression and returns step-by-step solution
   */
  static solve(expression: string): SolutionStep[] {
    try {
      const steps: SolutionStep[] = [];
      let currentExpr = expression;
      let stepNumber = 1;

      // Add initial step
      steps.push({
        id: `step-${stepNumber}`,
        expression: currentExpr,
        explanation: 'Original expression',
        latex: this.toLatex(currentExpr),
        stepNumber: stepNumber++,
      });

      // Parse the expression
      const node = math.parse(expression);

      // Simplify
      const simplified = math.simplify(node);
      if (simplified.toString() !== currentExpr) {
        currentExpr = simplified.toString();
        steps.push({
          id: `step-${stepNumber}`,
          expression: currentExpr,
          explanation: 'Simplify the expression',
          latex: this.toLatex(currentExpr),
          stepNumber: stepNumber++,
        });
      }

      // Evaluate if possible
      try {
        const result = math.evaluate(currentExpr);
        const resultStr = result.toString();

        if (resultStr !== currentExpr) {
          steps.push({
            id: `step-${stepNumber}`,
            expression: resultStr,
            explanation: 'Evaluate the expression',
            latex: this.toLatex(resultStr),
            stepNumber: stepNumber++,
          });
        }
      } catch (e) {
        // If evaluation fails, it might be an equation or unsolvable expression
      }

      return steps;
    } catch (error) {
      console.error('Math solver error:', error);
      return [
        {
          id: 'step-1',
          expression,
          explanation: 'Unable to solve expression',
          latex: expression,
          stepNumber: 1,
        },
      ];
    }
  }

  /**
   * Solves an equation (e.g., x + 2 = 5)
   */
  static solveEquation(equation: string): SolutionStep[] {
    try {
      const steps: SolutionStep[] = [];
      let stepNumber = 1;

      steps.push({
        id: `step-${stepNumber}`,
        expression: equation,
        explanation: 'Original equation',
        latex: this.toLatex(equation),
        stepNumber: stepNumber++,
      });

      // This is a simplified implementation
      // In production, you'd use a more sophisticated algebra system
      const parts = equation.split('=');
      if (parts.length === 2) {
        const left = parts[0].trim();
        const right = parts[1].trim();

        try {
          const leftNode = math.parse(left);
          const rightNode = math.parse(right);

          steps.push({
            id: `step-${stepNumber}`,
            expression: `${leftNode} = ${rightNode}`,
            explanation: 'Parse both sides',
            latex: this.toLatex(`${leftNode} = ${rightNode}`),
            stepNumber: stepNumber++,
          });

          // Simplified solving (this is a placeholder)
          const simplified = `Solution would appear here`;
          steps.push({
            id: `step-${stepNumber}`,
            expression: simplified,
            explanation: 'Solve for variable',
            latex: this.toLatex(simplified),
            stepNumber: stepNumber++,
          });
        } catch (e) {
          console.error('Equation parsing error:', e);
        }
      }

      return steps;
    } catch (error) {
      console.error('Equation solver error:', error);
      return [
        {
          id: 'step-1',
          expression: equation,
          explanation: 'Unable to solve equation',
          latex: equation,
          stepNumber: 1,
        },
      ];
    }
  }

  /**
   * Derives a function
   */
  static derivative(expression: string, variable = 'x'): SolutionStep[] {
    try {
      const steps: SolutionStep[] = [];
      let stepNumber = 1;

      const node = math.parse(expression);
      const derivative = math.derivative(node, variable);

      steps.push({
        id: `step-${stepNumber}`,
        expression: `d/d${variable}(${expression})`,
        explanation: 'Find derivative',
        latex: `\\frac{d}{d${variable}}(${this.toLatex(expression)})`,
        stepNumber: stepNumber++,
      });

      steps.push({
        id: `step-${stepNumber}`,
        expression: derivative.toString(),
        explanation: 'Derivative result',
        latex: this.toLatex(derivative.toString()),
        stepNumber: stepNumber++,
      });

      return steps;
    } catch (error) {
      console.error('Derivative error:', error);
      return [];
    }
  }

  /**
   * Converts expression to LaTeX notation
   */
  static toLatex(expression: string): string {
    try {
      const node = math.parse(expression);
      return node.toTex();
    } catch (error) {
      return expression;
    }
  }

  /**
   * Evaluates a function at specific points for graphing
   */
  static evaluateFunction(
    expression: string,
    variable = 'x',
    start = -10,
    end = 10,
    step = 0.1,
  ): Array<{x: number; y: number}> {
    try {
      const points: Array<{x: number; y: number}> = [];
      const node = math.parse(expression);
      const compiled = node.compile();

      for (let x = start; x <= end; x += step) {
        try {
          const scope = {[variable]: x};
          const y = compiled.evaluate(scope);

          if (typeof y === 'number' && isFinite(y)) {
            points.push({x, y});
          }
        } catch (e) {
          // Skip invalid points
        }
      }

      return points;
    } catch (error) {
      console.error('Function evaluation error:', error);
      return [];
    }
  }
}
