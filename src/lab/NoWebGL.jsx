import React from 'react';

// The Map and Topics tabs draw with WebGL. When a browser has it switched off
// (or the GPU driver refuses a context), three.js throws while mounting and,
// without a boundary, React unmounts the whole page: nav included. Everything
// here keeps that failure inside the panel and hands the visitor a way on.

let cached = null;

/** True when the browser can create a WebGL context. Checked once per page. */
export function hasWebGL() {
  if (cached !== null) return cached;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    cached = !!gl;
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    cached = false;
  }
  return cached;
}

/** The notice shown in place of a 3D view. */
export function NoWebGLNotice({ what = 'map', onGo }) {
  const links = [
    { tab: 'all', label: 'Browse projects', primary: true },
    { tab: 'reports', label: 'Read the guides' },
    { tab: 'insights', label: 'Quick answers' },
  ];
  return (
    <div role="status" className="bg-gray-900 border border-gray-700 rounded-lg p-5 md:p-6 mb-6">
      <div className="text-white font-medium mb-1">The {what} can't be drawn in this browser</div>
      <p className="text-gray-400 text-sm max-w-prose">
        It needs WebGL, which is switched off or unavailable here (hardware acceleration may be disabled).
        Every project is still in the list below. You can search it, sort it and open any project.
      </p>
      <div className="flex flex-wrap gap-2 mt-4">
        {links.map((l) => (
          <button
            key={l.tab}
            onClick={() => onGo(l.tab)}
            className={l.primary
              ? 'px-4 py-2 bg-white hover:bg-gray-200 rounded-md text-sm font-medium text-black'
              : 'px-4 py-2 border border-gray-600 hover:border-gray-400 rounded-md text-sm text-gray-200'}
          >{l.label}</button>
        ))}
      </div>
    </div>
  );
}

/** Catches a WebGL (or any) error thrown while a 3D view mounts or renders. */
export class GraphErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(err) {
    console.warn('[astrolab] 3D view failed, showing fallback:', err?.message ?? err);
    this.props.onFail?.();
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
