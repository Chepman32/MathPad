import React, {useState} from 'react';
import {
  StyleSheet,
  View,
  Text,
  SafeAreaView,
  FlatList,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import {Card} from '@/components/base/Card';
import {useEquationsStore} from '@/store';
import {useTheme} from '@/theme/ThemeContext';
import {Equation} from '@/types';
import {format} from 'date-fns';

export const LibraryScreen: React.FC = () => {
  const {colors, spacing, typography} = useTheme();
  const {equations, deleteEquation, toggleFavorite} = useEquationsStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'favorites'>('all');

  const filteredEquations = equations
    .filter(eq => {
      if (filter === 'favorites' && !eq.isFavorite) return false;
      if (searchQuery) {
        return (
          eq.expression.toLowerCase().includes(searchQuery.toLowerCase()) ||
          eq.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
        );
      }
      return true;
    })
    .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());

  const renderEquation = ({item}: {item: Equation}) => (
    <Card
      style={styles.equationCard}
      onPress={() => {
        // Navigate to equation detail
      }}
      onLongPress={() => {
        toggleFavorite(item.id);
      }}>
      <View style={styles.equationHeader}>
        <Text style={[styles.expression, {color: colors.text}, typography.headline]}>
          {item.expression}
        </Text>
        <TouchableOpacity onPress={() => toggleFavorite(item.id)}>
          <Text style={styles.favorite}>{item.isFavorite ? '★' : '☆'}</Text>
        </TouchableOpacity>
      </View>

      {item.solution && item.solution.length > 0 && (
        <Text style={[styles.solution, {color: colors.textSecondary}]}>
          Result: {item.solution[item.solution.length - 1].expression}
        </Text>
      )}

      <View style={styles.footer}>
        <Text style={[styles.date, {color: colors.textTertiary}]}>
          {format(item.updatedAt, 'MMM d, yyyy')}
        </Text>
        <TouchableOpacity onPress={() => deleteEquation(item.id)}>
          <Text style={[styles.delete, {color: colors.error}]}>Delete</Text>
        </TouchableOpacity>
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={[styles.container, {backgroundColor: colors.background}]}>
      <View style={styles.header}>
        <Text style={[styles.title, {color: colors.text}, typography.title1]}>Library</Text>

        <TextInput
          style={[
            styles.searchInput,
            {
              backgroundColor: colors.surface,
              color: colors.text,
              borderColor: colors.border,
            },
          ]}
          placeholder="Search equations..."
          placeholderTextColor={colors.textTertiary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />

        <View style={styles.filters}>
          <TouchableOpacity
            style={[
              styles.filterButton,
              {backgroundColor: filter === 'all' ? colors.primary : colors.surface},
            ]}
            onPress={() => setFilter('all')}>
            <Text
              style={[
                styles.filterText,
                {color: filter === 'all' ? '#FFFFFF' : colors.text},
              ]}>
              All
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.filterButton,
              {
                backgroundColor: filter === 'favorites' ? colors.primary : colors.surface,
              },
            ]}
            onPress={() => setFilter('favorites')}>
            <Text
              style={[
                styles.filterText,
                {color: filter === 'favorites' ? '#FFFFFF' : colors.text},
              ]}>
              Favorites
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={filteredEquations}
        renderItem={renderEquation}
        keyExtractor={item => item.id}
        contentContainerStyle={[styles.list, {padding: spacing.md}]}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={[styles.emptyText, {color: colors.textSecondary}]}>
              No equations yet. Start drawing!
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 16,
  },
  searchInput: {
    height: 44,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    borderWidth: 1,
    marginBottom: 12,
  },
  filters: {
    flexDirection: 'row',
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
  },
  list: {
    paddingBottom: 20,
  },
  equationCard: {
    marginBottom: 12,
  },
  equationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  expression: {
    flex: 1,
    fontSize: 17,
    fontWeight: '600',
  },
  favorite: {
    fontSize: 24,
    marginLeft: 8,
  },
  solution: {
    fontSize: 14,
    marginBottom: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  date: {
    fontSize: 12,
  },
  delete: {
    fontSize: 14,
    fontWeight: '600',
  },
  empty: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
  },
});
