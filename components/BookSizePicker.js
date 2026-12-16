'use client';

import { useState } from 'react';
import { SIZE_LIMITS, autoSize, coverFor } from '../lib/books';

const AVERAGE = { height: 285, width: 66 }; // the size of an "average" book, for comparison
const SCALE = 0.45;

export default function BookSizePicker({ slug, height, width, spine }) {
  const auto = autoSize(slug);
  const [isAuto, setIsAuto] = useState(height == null && width == null);
  const [h, setH] = useState(height ?? auto.height);
  const [w, setW] = useState(width ?? auto.width);
  const { a, b } = coverFor(slug || 'new', spine);

  function toggleAuto(checked) {
    setIsAuto(checked);
    if (checked) {
      setH(auto.height);
      setW(auto.width);
    }
  }

  const ghost = { height: AVERAGE.height * SCALE, width: AVERAGE.width * SCALE };

  return (
    <div className="form-field">
      <label>Book size on the home shelf</label>

      <div className="sizeprev" aria-hidden="true">
        <span className="sizeprev__ghost" style={ghost} />
        <span
          className="sizeprev__book"
          style={{ '--a': a, '--b': b, height: h * SCALE, width: w * SCALE }}
        />
        <span className="sizeprev__ghost" style={ghost} />
      </div>
      <span className="form-hint">
        The grey books are average size, so you can see how yours compares.
        {!slug && ' For a new post, the automatic size is set from its web address once you save it.'}
      </span>

      <label className="sizerow" htmlFor="book_height">
        <span>Height</span>
        <input
          id="book_height"
          name="book_height"
          type="range"
          min={SIZE_LIMITS.minH}
          max={SIZE_LIMITS.maxH}
          value={h}
          onChange={(e) => {
            setH(Number(e.target.value));
            setIsAuto(false);
          }}
        />
        <output>{h}px</output>
      </label>

      <label className="sizerow" htmlFor="book_width">
        <span>Width</span>
        <input
          id="book_width"
          name="book_width"
          type="range"
          min={SIZE_LIMITS.minW}
          max={SIZE_LIMITS.maxW}
          value={w}
          onChange={(e) => {
            setW(Number(e.target.value));
            setIsAuto(false);
          }}
        />
        <output>{w}px</output>
      </label>

      <label className="sizeauto">
        <input
          type="checkbox"
          name="auto_size"
          checked={isAuto}
          onChange={(e) => toggleAuto(e.target.checked)}
        />{' '}
        Use the automatic size ({auto.height} × {auto.width}px)
      </label>
    </div>
  );
}