import React, {useState} from 'react';
import {StyleSheet, View, Text, SafeAreaView, ScrollView} from 'react-native';
import {DrawingCanvas} from '@/components/DrawingCanvas';
import {GraphRenderer} from '@/components/GraphRenderer';
import {AnimatedButton} from '@/components/base/AnimatedButton';
import {useEditorStore, useEquationsStore} from '@/store';
import {useTheme} from '@/theme/ThemeContext';
import {RecognitionEngine} from '@/services/recognitionEngine';
import {MathSolver} from '@/services/mathSolver';
import {Equation, SolutionStep} from '@/types';

export const EditorScreen: React.FC = () => {
  const {colors, spacing, typography} = useTheme();
  const {currentStrokes, clearStrokes} = useEditorStore();
  const {addEquation} = useEquationsStore();
  const [recognizedExpression, setRecognizedExpression] = useState<string>('');
  const [solution, setSolution] = useState<SolutionStep[]>([]);
  const [showGraph, setShowGraph] = useState(false);

  const handleRecognize = async () => {
    if (currentStrokes.length === 0) return;

    const expression = await RecognitionEngine.recognize(currentStrokes);
    setRecognizedExpression(expression);

    // Solve the expression
    const steps = MathSolver.solve(expression);
    setSolution(steps);
  };

  const handleSave = () => {
    if (!recognizedExpression) return;

    const equation: Equation = {
      id: `eq-${Date.now()}`,
      expression: recognizedExpression,
      rawStrokes: currentStrokes,
      recognizedLatex: RecognitionEngine.toLatex(recognizedExpression),
      solution,
      createdAt: new Date(),
      updatedAt: new Date(),
      tags: [],
      isFavorite: false,
    };

    addEquation(equation);
    clearStrokes();
    setRecognizedExpression('');
    setSolution([]);
  };

  const handleClear = () => {
    clearStrokes();
    setRecognizedExpression('');
    setSolution([]);
    setShowGraph(false);
  };

  return (
    <SafeAreaView style={[styles.container, {backgroundColor: colors.background}]}>
      <View style={styles.header}>
        <Text style={[styles.title, {color: colors.text}, typography.title1]}>Math Editor</Text>
      </View>

      <DrawingCanvas />

      <View style={[styles.toolbar, {backgroundColor: colors.surface, padding: spacing.md}]}>
        <AnimatedButton title="Recognize" onPress={handleRecognize} size="small" />
        <AnimatedButton
          title="Clear"
          onPress={handleClear}
          size="small"
          variant="outline"
        />
        <AnimatedButton
          title="Save"
          onPress={handleSave}
          size="small"
          variant="secondary"
          disabled={!recognizedExpression}
        />
      </View>

      {recognizedExpression && (
        <ScrollView style={[styles.results, {backgroundColor: colors.surface}]}>
          <View style={styles.resultSection}>
            <Text style={[styles.sectionTitle, {color: colors.text}, typography.headline]}>
              Recognized:
            </Text>
            <Text style={[styles.expression, {color: colors.primary}, typography.title2]}>
              {recognizedExpression}
            </Text>
          </View>

          {solution.length > 0 && (
            <View style={styles.resultSection}>
              <Text style={[styles.sectionTitle, {color: colors.text}, typography.headline]}>
                Solution Steps:
              </Text>
              {solution.map(step => (
                <View key={step.id} style={styles.step}>
                  <Text style={[styles.stepNumber, {color: colors.textSecondary}]}>
                    Step {step.stepNumber}
                  </Text>
                  <Text style={[styles.stepExpression, {color: colors.text}]}>
                    {step.expression}
                  </Text>
                  <Text style={[styles.stepExplanation, {color: colors.textSecondary}]}>
                    {step.explanation}
                  </Text>
                </View>
              ))}
            </View>
          )}

          <AnimatedButton
            title={showGraph ? 'Hide Graph' : 'Show Graph'}
            onPress={() => setShowGraph(!showGraph)}
            fullWidth
          />

          {showGraph && (
            <View style={styles.graphContainer}>
              <GraphRenderer expression={recognizedExpression} />
            </View>
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
  },
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
  },
  results: {
    maxHeight: 300,
    padding: 16,
  },
  resultSection: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 8,
  },
  expression: {
    fontSize: 22,
    fontWeight: '700',
  },
  step: {
    marginBottom: 12,
    padding: 12,
    backgroundColor: '#F2F2F7',
    borderRadius: 8,
  },
  stepNumber: {
    fontSize: 12,
    marginBottom: 4,
  },
  stepExpression: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  stepExplanation: {
    fontSize: 14,
  },
  graphContainer: {
    marginTop: 16,
    alignItems: 'center',
  },
});
