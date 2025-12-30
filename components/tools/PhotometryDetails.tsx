import React from 'react';
import FalseColorDetail from './photometry/FalseColorDetail';
import WaveformDetail from './photometry/WaveformDetail';
import HistogramDetail from './photometry/HistogramDetail';
import VectorscopeDetail from './photometry/VectorscopeDetail';

export const PhotometryContent: Record<string, React.ComponentType> = {
  'histogram': HistogramDetail,
  'waveform': WaveformDetail,
  'false-color': FalseColorDetail,
  'vectorscope': VectorscopeDetail
};