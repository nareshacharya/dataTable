/**
 * Filter Presets Component
 * 
 * Allows users to save, load, and manage filter configurations for quick
 * access to commonly used filter combinations.
 */

import React, { useState, useCallback } from 'react';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { Input } from '../components/Input';
import { Modal } from '../components/Modal';
import { cn } from '../../utils/classNames';
import { useFilterState } from '../../controllers/filters/useFilterState';

// Filter presets props
export interface FilterPresetsProps {
  data: any[];
  onPresetApplied?: (preset: any) => void;
  onPresetSaved?: (preset: any) => void;
  onPresetDeleted?: (presetId: string) => void;
  className?: string;
  showSaveButton?: boolean;
  showDeleteButton?: boolean;
  showPresetDetails?: boolean;
  maxPresets?: number;
}

export const FilterPresets: React.FC<FilterPresetsProps> = ({
  data,
  onPresetApplied,
  onPresetSaved,
  onPresetDeleted,
  className,
  showSaveButton = true,
  showDeleteButton = true,
  showPresetDetails = true,
  maxPresets = 10,
}) => {
  // State
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [presetToDelete, setPresetToDelete] = useState<string | null>(null);
  const [newPresetName, setNewPresetName] = useState('');
  const [newPresetDescription, setNewPresetDescription] = useState('');
  const [newPresetCategory, setNewPresetCategory] = useState('Custom');

  // Filter state hook
  const filterState = useFilterState(data, {
    enablePresets: true,
    enableSnapshots: true,
  });

  // Handle save preset
  const handleSavePreset = useCallback(() => {
    if (!newPresetName.trim()) return;

    const preset = filterState.createPreset(
      newPresetName.trim(),
      newPresetDescription.trim() || undefined,
      newPresetCategory,
      []
    );

    setNewPresetName('');
    setNewPresetDescription('');
    setNewPresetCategory('Custom');
    setShowSaveModal(false);
    
    onPresetSaved?.(preset);
  }, [filterState, newPresetName, newPresetDescription, newPresetCategory, onPresetSaved]);

  // Handle apply preset
  const handleApplyPreset = useCallback(
    (presetId: string) => {
      const preset = filterState.applyPreset(presetId);
      if (preset) {
        onPresetApplied?.(preset);
      }
    },
    [filterState, onPresetApplied]
  );

  // Handle delete preset
  const handleDeletePreset = useCallback(
    (presetId: string) => {
      filterState.deletePreset(presetId);
      setShowDeleteModal(false);
      setPresetToDelete(null);
      onPresetDeleted?.(presetId);
    },
    [filterState, onPresetDeleted]
  );

  // Handle open save modal
  const handleOpenSaveModal = useCallback(() => {
    setShowSaveModal(true);
  }, []);

  // Handle open delete modal
  const handleOpenDeleteModal = useCallback((presetId: string) => {
    setPresetToDelete(presetId);
    setShowDeleteModal(true);
  }, []);

  // Get preset to delete
  const getPresetToDelete = () => {
    return filterState.filterPresets.find(p => p.id === presetToDelete);
  };

  // Format date
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  return (
    <div className={cn('bg-white border border-gray-200 rounded-lg shadow-sm', className)}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Icon name="settings" size="sm" className="text-gray-500" />
          <h3 className="text-sm font-medium text-gray-900">Filter Presets</h3>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
            {filterState.filterPresets.length}
          </span>
        </div>
        
        {showSaveButton && (
          <Button
            variant="primary"
            size="sm"
            onClick={handleOpenSaveModal}
            disabled={filterState.filterPresets.length >= maxPresets}
            className="text-xs"
          >
            <Icon name="plus" size="xs" className="mr-1" />
            Save Current
          </Button>
        )}
      </div>

      {/* Presets List */}
      <div className="p-4">
        {filterState.filterPresets.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="settings" size="lg" className="mx-auto text-gray-400 mb-2" />
            <p className="text-sm text-gray-500 mb-4">No presets saved yet</p>
            <Button
              variant="outline"
              size="sm"
              onClick={handleOpenSaveModal}
              className="text-xs"
            >
              <Icon name="plus" size="xs" className="mr-1" />
              Create First Preset
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {filterState.filterPresets.map((preset) => (
              <div
                key={preset.id}
                className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-md hover:bg-gray-100 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <h4 className="text-sm font-medium text-gray-900 truncate">
                      {preset.name}
                    </h4>
                    {preset.isDefault && (
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        Default
                      </span>
                    )}
                  </div>
                  
                  {showPresetDetails && (
                    <div className="mt-1 space-y-1">
                      {preset.description && (
                        <p className="text-xs text-gray-600 truncate">
                          {preset.description}
                        </p>
                      )}
                      
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <span>Category: {preset.category}</span>
                        <span>Used: {preset.useCount} times</span>
                        {preset.lastUsed && (
                          <span>Last used: {formatDate(preset.lastUsed)}</span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="flex items-center space-x-2 ml-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleApplyPreset(preset.id)}
                    className="text-xs"
                  >
                    <Icon name="check" size="xs" className="mr-1" />
                    Apply
                  </Button>
                  
                  {showDeleteButton && !preset.isDefault && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleOpenDeleteModal(preset.id)}
                      className="text-xs text-red-600 hover:text-red-700"
                    >
                      <Icon name="trash" size="xs" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Save Preset Modal */}
      <Modal
        isOpen={showSaveModal}
        onClose={() => setShowSaveModal(false)}
        title="Save Filter Preset"
        size="md"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Preset Name *
            </label>
            <Input
              value={newPresetName}
              onValueChange={setNewPresetName}
              placeholder="Enter preset name..."
              className="w-full"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <Input
              value={newPresetDescription}
              onValueChange={setNewPresetDescription}
              placeholder="Enter description (optional)..."
              className="w-full"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <select
              value={newPresetCategory}
              onChange={(e) => setNewPresetCategory(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="Custom">Custom</option>
              <option value="Work">Work</option>
              <option value="Personal">Personal</option>
              <option value="Project">Project</option>
            </select>
          </div>
          
          <div className="flex items-center justify-end space-x-2 pt-4">
            <Button
              variant="ghost"
              onClick={() => setShowSaveModal(false)}
              className="text-xs"
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleSavePreset}
              disabled={!newPresetName.trim()}
              className="text-xs"
            >
              Save Preset
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete Preset Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Filter Preset"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Are you sure you want to delete the preset "{getPresetToDelete()?.name}"? 
            This action cannot be undone.
          </p>
          
          <div className="flex items-center justify-end space-x-2 pt-4">
            <Button
              variant="ghost"
              onClick={() => setShowDeleteModal(false)}
              className="text-xs"
            >
              Cancel
            </Button>
            <Button
              variant="error"
              onClick={() => presetToDelete && handleDeletePreset(presetToDelete)}
              className="text-xs"
            >
              Delete Preset
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

// Export types
export type { FilterPresetsProps };

