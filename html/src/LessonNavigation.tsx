import type { Navigation } from './types';

export function LessonNavigation({ navigation }: { navigation: Navigation }) {
  return (
    <nav id="chapters-nav" aria-label="Moduły i zadania">
      {navigation.chapters.map((chapter) => (
        <div className="chapter" key={chapter.index}>
          <button
            className={
              chapter.active ? 'chapter-button active' : 'chapter-button'
            }
            type="button"
            aria-expanded={chapter.expanded}
            onClick={chapter.toggle}
          >
            <span className="chapter-no">{chapter.icon}</span>
            <span className="chapter-info">
              <span className="chapter-name">{chapter.name}</span>
              <span className="chapter-count">
                {chapter.completed}/{chapter.lessons.length} ukończonych
              </span>
            </span>
            <span className="chevron">▶</span>
          </button>
          {chapter.expanded && (
            <div className="lesson-list">
              {chapter.lessons.map((lesson) => (
                <button
                  key={lesson.id}
                  type="button"
                  className={
                    'lesson-button' +
                    (lesson.selected ? ' selected' : '') +
                    (lesson.completed ? ' done' : '')
                  }
                  onClick={lesson.select}
                >
                  <span className="lesson-marker">{lesson.marker}</span>
                  <span>{lesson.title}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </nav>
  );
}
