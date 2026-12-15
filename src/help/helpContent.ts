export type HelpScreenshotLayout = "auto" | "wide" | "inline-left" | "inline-right";

export type HelpBlock =
  | { type: "paragraph"; text: string }
  | { type: "bullets"; items: string[] }
  | { type: "steps"; items: string[]; start?: number }
  | { type: "note"; title: string; text: string; tone?: "tip" | "warning" }
  | {
      type: "screenshot";
      id: HelpScreenshotId;
      alt: string;
      caption: string;
      layout?: HelpScreenshotLayout;
    }
  | { type: "keys"; items: Array<[keys: string, action: string]> };

export interface HelpSection {
  title: string;
  blocks: HelpBlock[];
}

export interface HelpArticle {
  id: string;
  title: string;
  summary: string;
  sections: HelpSection[];
}

export interface HelpGroup {
  id: string;
  title: string;
  articles: HelpArticle[];
}

export const HELP_SCREENSHOTS = {
  "app-overview": { physicalWidth: 1400, physicalHeight: 1000, framing: "full app" },
  "connection-dialog": { physicalWidth: 960, physicalHeight: 720, framing: "dialog crop" },
  "connection-sidebar": { physicalWidth: 560, physicalHeight: 820, framing: "sidebar crop" },
  "connection-actions": { physicalWidth: 720, physicalHeight: 720, framing: "sidebar and menu" },
  "server-monitor": { physicalWidth: 1440, physicalHeight: 850, framing: "window crop" },
  "server-admin": { physicalWidth: 1440, physicalHeight: 850, framing: "window crop" },
  "database-overview": { physicalWidth: 1440, physicalHeight: 850, framing: "main pane" },
  "database-organize": { physicalWidth: 1440, physicalHeight: 850, framing: "main pane" },
  "table-actions": { physicalWidth: 1000, physicalHeight: 720, framing: "tiles and menu" },
  "schema-compare": { physicalWidth: 1440, physicalHeight: 850, framing: "main pane" },
  "backup-restore": { physicalWidth: 1000, physicalHeight: 720, framing: "dialog crop" },
  "table-overview": { physicalWidth: 1488, physicalHeight: 790, framing: "main pane" },
  "column-controls": { physicalWidth: 1100, physicalHeight: 760, framing: "grid crop" },
  "row-editing": { physicalWidth: 1200, physicalHeight: 760, framing: "grid and editor" },
  "copy-export": { physicalWidth: 1000, physicalHeight: 720, framing: "grid and menu" },
  "json-inspector": { physicalWidth: 1440, physicalHeight: 850, framing: "main pane" },
  "table-designer-columns": { physicalWidth: 1440, physicalHeight: 850, framing: "main pane" },
  "table-designer-indexes": { physicalWidth: 1440, physicalHeight: 850, framing: "main pane" },
  "query-workspace": { physicalWidth: 1440, physicalHeight: 850, framing: "main pane" },
  "query-autocomplete": { physicalWidth: 1100, physicalHeight: 680, framing: "editor crop" },
  "query-results": { physicalWidth: 1440, physicalHeight: 850, framing: "main pane" },
  "query-analysis": { physicalWidth: 1440, physicalHeight: 850, framing: "main pane" },
  "query-tools": { physicalWidth: 1100, physicalHeight: 760, framing: "toolbar and menus" },
  "relations-overview": { physicalWidth: 1440, physicalHeight: 850, framing: "main pane" },
  "relation-editor": { physicalWidth: 960, physicalHeight: 720, framing: "dialog crop" },
  "relation-cell-menu": { physicalWidth: 1000, physicalHeight: 700, framing: "grid and menu" },
  "tabs-windows": { physicalWidth: 1440, physicalHeight: 850, framing: "app chrome" },
  "settings-transfer": { physicalWidth: 1000, physicalHeight: 720, framing: "dialog crop" },
  "main-first_run": { physicalWidth: 1333, physicalHeight: 790, framing: "annotated main window" },
  "main-file-import": { physicalWidth: 400, physicalHeight: 159, framing: "File menu crop" },
  "main-import_dialog": { physicalWidth: 680, physicalHeight: 403, framing: "import dialog" },
  "main-import_dialog-confirm": { physicalWidth: 666, physicalHeight: 505, framing: "import preview dialog" },
  "main-db": { physicalWidth: 2058, physicalHeight: 1753, framing: "connected main window" },
  "main-db-folder": { physicalWidth: 1098, physicalHeight: 373, framing: "database folder view" },
  "main-db-context": { physicalWidth: 774, physicalHeight: 609, framing: "table context menu" },
  "main-new_connection": { physicalWidth: 580, physicalHeight: 636, framing: "new connection dialog" },
  "db-drag_to_folder": { physicalWidth: 843, physicalHeight: 301, framing: "annotated folder drop target" },
  "db-drag_to_db": { physicalWidth: 466, physicalHeight: 361, framing: "annotated database drop target" },
  "db-menu": { physicalWidth: 460, physicalHeight: 441, framing: "database context menu" },
  "db-compare_schema_config": { physicalWidth: 930, physicalHeight: 780, framing: "database compare dialog" },
  "table-compare_schema_config": { physicalWidth: 930, physicalHeight: 430, framing: "table compare dialog" },
  "db-diff": { physicalWidth: 910, physicalHeight: 728, framing: "annotated database diff" },
  "table-sync": { physicalWidth: 830, physicalHeight: 659, framing: "synchronize schema dialog" },
  "connection-monitor": { physicalWidth: 1118, physicalHeight: 669, framing: "monitor window" },
  "connection-admin-config": { physicalWidth: 1250, physicalHeight: 819, framing: "configuration tab" },
  "connection-admin-service": { physicalWidth: 883, physicalHeight: 423, framing: "service tab" },
  "connection-admin-logs": { physicalWidth: 940, physicalHeight: 590, framing: "logs tab" },
  "connection-reorder": { physicalWidth: 538, physicalHeight: 481, framing: "annotated connection drag" },
  "connection-db_expanded": { physicalWidth: 380, physicalHeight: 444, framing: "annotated expanded database" },
  "db-search": { physicalWidth: 775, physicalHeight: 429, framing: "annotated database search" },
  "db-multiselect": { physicalWidth: 1108, physicalHeight: 496, framing: "multi-table context menu" },
  "table-columns_filter": { physicalWidth: 726, physicalHeight: 606, framing: "column visibility menu" },
  "table-copy_rows_and_columns": { physicalWidth: 801, physicalHeight: 549, framing: "cell selection copy menu" },
  "table-column_menu": { physicalWidth: 675, physicalHeight: 546, framing: "column sort and filter menu" },
  "table-filter-auto_suggest": { physicalWidth: 659, physicalHeight: 544, framing: "Equals filter with value suggestions" },
  "table-views": { physicalWidth: 960, physicalHeight: 581, framing: "saved Views menu" },
  "table-select_row": { physicalWidth: 928, physicalHeight: 399, framing: "annotated row selection" },
  "table-select cell": { physicalWidth: 691, physicalHeight: 306, framing: "annotated cell selection" },
  "table-duplicate_row": { physicalWidth: 1158, physicalHeight: 366, framing: "annotated duplicated row" },
  "table-edit_cell": { physicalWidth: 670, physicalHeight: 416, framing: "annotated inline cell edit" },
  "table-import_json": { physicalWidth: 805, physicalHeight: 583, framing: "JSON import preview dialog" },
  "table-import_json_map": { physicalWidth: 805, physicalHeight: 750, framing: "JSON field mapping dialog" },
  "table-json": { physicalWidth: 1473, physicalHeight: 1318, framing: "annotated JSON tools workspace" },
  "table-new": { physicalWidth: 1550, physicalHeight: 1218, framing: "annotated new table designer" },
  "table-new_indexes": { physicalWidth: 966, physicalHeight: 745, framing: "annotated Indexes tab" },
  "table-fks": { physicalWidth: 966, physicalHeight: 745, framing: "annotated Foreign Keys tab" },
  "query-overview": { physicalWidth: 1333, physicalHeight: 790, framing: "annotated query workspace" },
  "query-explain": { physicalWidth: 1324, physicalHeight: 893, framing: "annotated Query Analysis panel" },
  "query-new": { physicalWidth: 861, physicalHeight: 474, framing: "annotated Saved queries menu" },
  "query-history": { physicalWidth: 930, physicalHeight: 730, framing: "annotated Query History" },
  "query-params": { physicalWidth: 569, physicalHeight: 322, framing: "editor with placeholders plus the Query parameters dialog" },
  "query-params-nested": { physicalWidth: 582, physicalHeight: 337, framing: "Query parameters dialog with an inner field filled and an outer query-fed menu" },
  "query-expand-star": { physicalWidth: 574, physicalHeight: 586, framing: "toolbar * button with the Replace * with columns dialog" },
  "table-to-query-source": { physicalWidth: 1492, physicalHeight: 1079, framing: "table view with filters and the Customer peek open, before to Query" },
  "table-to-query": { physicalWidth: 1489, physicalHeight: 1024, framing: "the generated query tab with the peek as a JSON column" },
  "main-import-host-map": { physicalWidth: 671, physicalHeight: 645, framing: "Import Workspace step 2 with a host mapping row" },
  "db-export-setup": { physicalWidth: 571, physicalHeight: 495, framing: "Export database setup dialog" },
  "relations-export": { physicalWidth: 572, physicalHeight: 299, framing: "Export relations dialog" },
  "relations-clear-warning": { physicalWidth: 770, physicalHeight: 383, framing: "Clear all relations dialog with the peek layout warning list" },
  "query-multi": { physicalWidth: 773, physicalHeight: 591, framing: "annotated result-set tabs" },
  "relations": { physicalWidth: 1014, physicalHeight: 410, framing: "Relations View" },
  "relation-edit": { physicalWidth: 930, physicalHeight: 351, framing: "Edit Relation dialog" },
  "relations-copy": { physicalWidth: 630, physicalHeight: 350, framing: "Copy Relations dialog" },
  "relations-menu": { physicalWidth: 1625, physicalHeight: 875, framing: "annotated cell Relations menu" },
} as const;

export type HelpScreenshotId = keyof typeof HELP_SCREENSHOTS;

const shot = (
  id: HelpScreenshotId,
  alt: string,
  caption: string,
  layout: HelpScreenshotLayout = "auto"
): HelpBlock => ({ type: "screenshot", id, alt, caption, layout });

export const HELP_GROUPS: HelpGroup[] = [
  {
    id: "start",
    title: "Getting started",
    articles: [
      {
        id: "welcome",
        title: "Welcome to DB Sage",
        summary: "A quick tour of the workspace and the fastest path to your data.",
        sections: [
          {
            title: "What DB Sage is",
            blocks: [
              {
                type: "paragraph",
                text: "DB Sage is a desktop workbench for MySQL built around core principles:",
              },
            ],
          },
          {
            title: "Find your data fast",
            blocks: [
              {
                type: "paragraph",
                text: "Open a table and click any column header to sort, search/filter or alias the column. Filter the column to NULL or NOT NULL values in just 2 clicks. Filter suggestions (EQUALS, etc) pull from the column's distinct values in real-time. Clearly see when a table is filtered by:",
              },
              {
                type: "steps",
                items: [
                  "the yellow background on the filtered column(s)",
                  "the yellow overline on the table",
                  "the Clear Filters button",
                ],
              },
            ],
          },
          {
            title: "Find related data instantly",
            blocks: [
              {
                type: "paragraph",
                text: "Relations are a DB Sage construct. Define arbitrary relationships between any 2 tables that have equal columnar values, regardless of MySQL foreign keys. Select a row, open the Relations panel, and peek at its related rows in a panel of their own. Each related row may be related to other rows. Peek again from there, as deep as the relations go.",
              },
              {
                type: "paragraph",
                text: "Peek layouts are automatically saved per table and every table can have its own completely customized layout. You can quickly configure peek tables to show only relevant columns using the eyeball column filter.",
              },
            ],
          },
          {
            title: "JSON columns are first class citizens",
            blocks: [
              {
                type: "paragraph",
                text: "Use the Column Filter menu to display only the specific properties of each JSON value you care about. Open the Inspector with a JSON column selected to navigate the JSON as a tree. Search the JSON tree and matches will be highlighted and scrolled into view. Search stays pinned while you navigate other parent rows. DB Sage supports a small DSL (Domain-Specific Language) for formatting and searching JSON values.",
              },
              {
                type: "paragraph",
                text: "Around that core sits everything a daily database job needs: a query editor that explains and grades your SQL, a visual table designer, schema comparison and one-step synchronization between databases, JSON import and multi-format export, backup and restore, live server monitoring, local server configuration and more.",
              },
            ],
          },
          {
            title: "Choose how to begin",
            blocks: [
              {
                type: "paragraph",
                text: "Connections live in the left sidebar. On a new installation, choose + beside Connections to create one. A dimmed connection with a disconnected icon is already saved but is not currently connected; click it once to connect. If you are moving from another DB Sage installation, File > Import Workspace can restore exported connections and other workspace data instead.",
              },
              shot(
                "main-first_run",
                "DB Sage before a database connection is opened, annotated with the new and existing connection entry points",
                "Choose + to create a connection profile. A saved connection remains in the sidebar while disconnected and can be opened again without re-entering its details.",
                "wide"
              ),
            ],
          },
          {
            title: "Your first minute",
            blocks: [
              {
                type: "steps",
                items: [
                  "Create a connection with +, import an existing DB Sage setup, or use a saved profile already shown in the sidebar.",
                  "Click the connection once, then expand it to see its databases.",
                  "Double-click a database for its visual Database View, or expand it in the tree and open a table directly.",
                  "Use New Query in a database toolbar whenever you want a SQL workspace scoped to that database.",
                ],
              },
              {
                type: "note",
                title: "Look for right-click actions",
                text: "Connections, databases, folders, tables, tabs, rows, cells, and column headers all expose useful context menus.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "connections",
    title: "Connections",
    articles: [
      {
        id: "connections-create",
        title: "Add and connect",
        summary: "Create, test, edit, connect, and disconnect database profiles.",
        sections: [
          {
            title: "Create a profile",
            blocks: [
              shot(
                "main-new_connection",
                "New connection dialog with fields for a local MySQL server",
                "Give the profile a recognizable name, enter the server address and credentials, and optionally choose a default database. Test verifies the details before Add saves the profile.",
                "inline-right"
              ),
              {
                type: "steps",
                items: [
                  "Choose + in the Connections header.",
                  "Enter a recognizable profile name, then the server host, port, username, and password.",
                  "Optionally enter a default database to open that database first after connecting. Leave SSL enabled when the server supports it.",
                  "Choose Test to catch network or credential problems without saving the profile.",
                  "Choose Add, then click the new connection once to connect and load its databases.",
                ],
              },
              {
                type: "note",
                title: "Safe credential storage",
                text: "Saved passwords are protected by Windows Credential Manager rather than stored in the workspace file. An exported workspace file must use a passphrase whenever connection profiles are included.",
              },
            ],
          },
          {
            title: "Connection state",
            blocks: [
              {
                type: "bullets",
                items: [
                  "Click a disconnected profile once to connect.",
                  "Use the power button on a connected profile to disconnect without deleting it.",
                  "Right-click a profile to rename, edit, create a database, disconnect, or delete the profile.",
                ],
              },
            ],
          },
        ],
      },
      {
        id: "connections-sidebar",
        title: "Navigate the sidebar",
        summary: "Move through connections, databases, folders, and tables.",
        sections: [
          {
            title: "Tree navigation",
            blocks: [
              shot(
                "connection-db_expanded",
                "An expanded MySQL database showing tables inside and outside a folder",
                "Use the disclosure arrows to expand connections, databases, and folders. A folder's count shows how many tables it contains; unfiled tables remain directly under the database.",
                "inline-right"
              ),
              {
                type: "bullets",
                items: [
                  "A database expands to show its unfiled tables and client-side folders.",
                  "Double-click a database or table to open it in the main workspace.",
                  "DB Sage folders organize the sidebar and Database View only; they do not alter MySQL.",
                  "The Monitor button appears on connected profiles. Localhost connections also expose Server Admin.",
                ],
              },
            ],
          },
          {
            title: "Reorder connections",
            blocks: [
              shot(
                "connection-reorder",
                "A localhost connection header being dragged above Demo MySQL",
                "Drag a connection by its header to change the order of saved connections in the sidebar.",
                "inline-left"
              ),
              {
                type: "paragraph",
                text: "Connection order is saved automatically. Drag the connection name and status header—not one of its databases or tables—and release it at the desired position.",
              },
            ],
          },
        ],
      },
      {
        id: "connections-manage",
        title: "Database operations",
        summary: "Create, back up, restore, compare, and remove databases.",
        sections: [
          {
            title: "Connection and database menus",
            blocks: [
              shot(
                "db-menu",
                "A database context menu open from the connection sidebar",
                "Right-click a database to start a query, compare schemas, create or restore a backup, or drop the database. Right-click the connection itself when you need to create a new database.",
                "inline-right"
              ),
              {
                type: "bullets",
                items: [
                  "New Database is available from a connection's context menu.",
                  "Backup Database writes a DB Sage backup file and shows progress.",
                  "Restore Database restores into a safe copy first; review it before choosing Make Live.",
                  "Compare DB Schemas compares whole databases and expands any changed table to show its column and index differences in place.",
                  "Drop Database is destructive and always requires confirmation.",
                ],
              },
              shot(
                "backup-restore",
                "Database restore workflow",
                "Restore uses a staged copy so you can inspect the result before swapping it into the live database name."
              ),
            ],
          },
        ],
      },
      {
        id: "connections-monitor",
        title: "Monitor",
        summary: "Inspect live server activity, history, and processes.",
        sections: [
          {
            title: "Monitor window",
            blocks: [
              shot(
                "connection-monitor",
                "Monitor window showing server vitals, history charts, and active processes",
                "Monitor combines current server counters, sampled history, and the live MySQL process list in a separate window.",
                "wide"
              ),
              {
                type: "paragraph",
                text: "Open Monitor from a connected profile. Pause freezes live polling while you inspect a moment in time; Refresh reads immediately, and the interval menu controls how often the current values and process list update.",
              },
              {
                type: "bullets",
                items: [
                  "Hide sleeping removes idle connections from the process list without terminating them.",
                  "The summary cards show resources, uptime, activity rates, connections, slow queries, network traffic, and buffer-pool misses.",
                  "Choose a History window to compare query, thread, network, and buffer-miss trends over time.",
                ],
              },
            ],
          },
        ],
      },
      {
        id: "connections-server-admin",
        title: "Server Admin",
        summary: "Control the local MySQL service, read its logs, and edit its configuration.",
        sections: [
          {
            title: "Windows service control",
            blocks: [
              {
                type: "note",
                title: "Local connections only",
                text: "Server Admin is available only for connections to localhost. It controls the MySQL installation on this computer and does not appear for remote servers.",
              },
              {
                type: "paragraph",
                text: "When MySQL is installed as a Windows service, the Service tab shows its current state, registered executable, and defaults file.",
              },
              shot(
                "connection-admin-service",
                "Server Admin Service tab showing a running MySQL80 Windows service",
                "Start, stop, or restart the detected service and choose whether Windows starts it automatically, manually, or not at all.",
                "wide"
              ),
              {
                type: "note",
                title: "Administrator approval is action-specific",
                text: "Service controls and startup changes open a focused Windows UAC prompt when needed. DB Sage itself does not remain elevated.",
              },
            ],
          },
          {
            title: "Server logs",
            blocks: [
              shot(
                "connection-admin-logs",
                "Server Admin Logs tab displaying the MySQL error log",
                "Switch among the Error, Slow Query, and General logs. Wrap changes long-line display, Live refreshes every two seconds, and the filter narrows the visible entries.",
                "wide"
              ),
              {
                type: "paragraph",
                text: "DB Sage finds the configured log files and reads their recent contents. Slow Query entries receive a structured view when MySQL's standard slow-log format is available; Error and General logs retain their original text.",
              },
            ],
          },
          {
            title: "MySQL configuration",
            blocks: [
              shot(
                "connection-admin-config",
                "Server Admin Configuration tab in guided Form mode",
                "Form mode provides guided controls and explanations for common my.ini options. Raw mode exposes the complete file without discarding settings the form does not recognize.",
                "wide"
              ),
              {
                type: "bullets",
                items: [
                  "Use Option file to confirm which discovered my.ini is applied before editing.",
                  "Form mode groups common settings and explains multi-choice values such as sql_mode.",
                  "Raw mode edits the same file directly; switching modes preserves all unknown options.",
                  "Save requests administrator approval when necessary.",
                ],
              },
              {
                type: "note",
                tone: "warning",
                title: "Restart MySQL to apply saved changes",
                text: "Saving updates the option file, but MySQL continues using its current configuration until the service is restarted.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "database-view",
    title: "Database View",
    articles: [
      {
        id: "database-browse",
        title: "Browse a database",
        summary: "Filter, open, select, and refresh tables from the visual tile view.",
        sections: [
          {
            title: "Database toolbar",
            blocks: [
              shot(
                "main-db",
                "DB Sage with Demo MySQL connected and a database open",
                "The selected database opens in the main pane while the same connection, databases, folders, and tables remain available in the sidebar. The database toolbar starts a table design, query, or Relations View.",
                "wide"
              ),
              {
                type: "bullets",
                items: [
                  "Type in Filter tables to narrow a large schema instantly.",
                  "Double-click a table tile to browse its rows. Double-click a folder to enter it.",
                  "Use Refresh after schema changes made outside DB Sage.",
                  "The selected table count and total table count stay visible while you work.",
                ],
              },
            ],
          },
          {
            title: "Quick table search",
            blocks: [
              shot(
                "db-search",
                "Database View filtered to the event_log table by a quick search",
                "Type part of a table or folder name to narrow Database View immediately. Use the clear button inside the search box to restore the complete list.",
                "inline-right"
              ),
              {
                type: "paragraph",
                text: "Search filters the current database or open folder as you type; it does not query table rows or change the database. This is the fastest way to find a table in a large schema.",
              },
            ],
          },
          {
            title: "Selecting tables",
            blocks: [
              shot(
                "db-multiselect",
                "Two selected table tiles with the multi-table context menu open",
                "Right-click within a multi-table selection to use supported actions on the whole group, including truncate, delete, or exporting SQL that recreates the selected tables with or without their data.",
                "wide"
              ),
              {
                type: "bullets",
                items: [
                  "Click empty space and drag a marquee around several tiles.",
                  "Use Ctrl+click to add or remove individual tables from the selection.",
                  "Right-click a selected table to run actions on the whole selection when the action supports it.",
                ],
              },
            ],
          },
        ],
      },
      {
        id: "database-organize",
        title: "Organize and copy",
        summary: "Use folders and copy one or more tables within or across servers.",
        sections: [
          {
            title: "Organize tables with folders",
            blocks: [
              shot(
                "db-drag_to_folder",
                "A customers table tile being dragged onto the Sales folder",
                "While dragging a table, the highlighted folder border identifies the active drop target. Release there to file the table without changing the MySQL schema.",
                "wide"
              ),
              {
                type: "bullets",
                items: [
                  "Drag a table onto a folder to file it, or back to the database root to unfile it.",
                  "Folder organization appears in both the connection sidebar and Database View.",
                  "Folders exist only in DB Sage, so moving a table never renames it or changes its MySQL schema.",
                ],
              },
            ],
          },
          {
            title: "Copy table(s) to another database",
            blocks: [
              shot(
                "db-drag_to_db",
                "An event_log table being dragged to another database in the sidebar",
                "Drop selected table tiles onto a destination database, then choose whether to copy only their definitions or both their definitions and rows.",
                "wide"
              ),
              {
                type: "bullets",
                items: [
                  "Select one or more table tiles, then drag them onto the destination database in the sidebar.",
                  "Choose structure only to create empty tables, or structure and data to copy their rows as well.",
                  "The destination may belong to the same connection or another connected server.",
                  "Large data copies report progress and can be cancelled.",
                ],
              },
            ],
          },
        ],
      },
      {
        id: "database-folders",
        title: "Folders and table actions",
        summary: "Group tables and use the tile context menus safely.",
        sections: [
          {
            title: "Folders",
            blocks: [
              shot(
                "main-db-folder",
                "The Sales folder open in Database View",
                "Opening a folder narrows Database View to the tables filed there. Use the yellow database button to return to the database root.",
                "wide"
              ),
              {
                type: "paragraph",
                text: "Folders are a DB Sage organization feature, not objects created in MySQL. Right-click empty space in the database root to create one, then drag table tiles into it. Rename a folder from its context menu or delete it; deleting a folder returns its tables to the database root and never drops the tables.",
              },
            ],
          },
          {
            title: "Table actions",
            blocks: [
              shot(
                "main-db-context",
                "A table selected in Database View with its context menu open",
                "Right-click a table for structure, copy, comparison, rename, destructive data actions, JSON import, and SQL-script export. Actions below the divider operate on table data or create an external file.",
                "wide"
              ),
              {
                type: "note",
                tone: "warning",
                title: "Truncate and drop are destructive",
                text: "Truncate removes every row but keeps the table. Drop removes the table itself. DB Sage asks for confirmation before either operation.",
              },
            ],
          },
        ],
      },
      {
        id: "database-compare",
        title: "Compare schemas",
        summary: "Compare two databases or two individual tables and synchronize differences.",
        sections: [
          {
            title: "Choose what to compare",
            blocks: [
              {
                type: "steps",
                items: [
                  "Right-click a database and choose Compare DB Schemas, or use Compare Table Schemas on a table for a focused comparison.",
                  "Set both sides. Each card has its own connection, database, and (for a table compare) table, so any two tables or databases can be compared, even across connections.",
                  "Choose Compare. The result opens in a Diff tab.",
                ],
              },
              shot(
                "table-compare_schema_config",
                "Compare Schema dialog with Source and Target cards, each holding connection, database, and table selects",
                "The Source card starts on the table you right-clicked. The Target card starts on the same connection with no database chosen; pick one and the matching table name is selected for you when it exists there.",
                "wide"
              ),
              shot(
                "db-compare_schema_config",
                "Compare Database Schema dialog with Select specific tables checked and a list of table checkboxes",
                "A database compare covers every table by default. Check Select specific tables to limit it: filter the list, use Select shown and Clear shown, or drag across the checkboxes to paint a selection.",
                "wide"
              ),
            ],
          },
          {
            title: "Read the comparison",
            blocks: [
              {
                type: "paragraph",
                text: "The comparison opens in its own Diff tab and reads like a report. It is grouped by kind of difference, and each group is colored by what it means: red for objects found only on the source side, green for objects found only on the target side, and orange for objects that exist on both sides but differ. Table-level detail is one click away, so you can move from a database overview to a single column change without leaving the tab.",
              },
              shot(
                "db-diff",
                "Annotated database diff showing the source and target cards, the database differences sections, an expanded table, and the Export button",
                "The header shows the two sides as cards with a swap arrow between them. Red and green sections list tables found on only one side; the orange section lists tables whose structure differs. Export saves the whole comparison as a plain-English text file.",
                "wide"
              ),
              {
                type: "bullets",
                items: [
                  "Click a table in the orange section to expand its full comparison in place: columns and indexes found on one side only, and changed columns with the source and destination definitions side by side. Click it again to collapse.",
                  "Every section folds. Collapsed sections stay collapsed when you switch tabs.",
                  "Swap reverses the direction, so the source becomes the destination.",
                  "Refresh re-reads both sides after you change either structure.",
                ],
              },
            ],
          },
          {
            title: "Synchronize a table",
            blocks: [
              {
                type: "paragraph",
                text: "In a table comparison, Sync applies the source structure to the destination. Uncheck any change you do not want, review the generated SQL, then choose Execute.",
              },
              shot(
                "table-sync",
                "Synchronize Schema dialog listing column and index changes with checkboxes, the generated ALTER TABLE, and a destructive-changes warning",
                "Each change is one checkbox. Destructive changes, such as dropping a column, are marked in red and counted at the bottom. Everything runs as a single atomic ALTER TABLE, so a failure leaves the destination unchanged.",
                "wide"
              ),
              {
                type: "note",
                tone: "warning",
                title: "Undo restores structure only",
                text: "After a sync, Undo Sync runs the reverse ALTER against the destination. It restores the structure, but data lost by a dropped column cannot be recovered.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "table-view",
    title: "Table View",
    articles: [
      {
        id: "table-browse",
        title: "Browse rows",
        summary: "Understand the grid, pages, row counts, selection, and navigation.",
        sections: [
          {
            title: "Table workspace",
            blocks: [
              shot(
                "table-overview",
                "Table View showing rows and its toolbar",
                "The toolbar handles schema editing, inserts, refresh, import, to Query, saved views, export, and the Inspector. to Query opens a new query tab with the SQL this view amounts to: its visible columns with their aliases, its filters, and its sort. With the Relations panel showing, every open peek at each level rides along as a JSON column, or only the selected peek in Solo mode; see From a table view to a query. Paging controls stay at the bottom."
              ),
              {
                type: "bullets",
                items: [
                  "Use the footer to move between pages, enter a page number, change rows per page, or request an exact COUNT(*).",
                  "Right-click rows and cells for copy, delete, and value actions. The Relations button in the toolbar opens the Relations panel for the selected row.",
                ],
              },
            ],
          },
          {
            title: "Select rows",
            blocks: [
              shot(
                "table-select_row",
                "A complete products row selected from its row-number gutter",
                "Click a row number in the left gutter to select the complete row. The selection highlight spans every visible column.",
                "wide"
              ),
              {
                type: "paragraph",
                text: "Use Ctrl+click to toggle individual rows or Shift+click to extend a contiguous range. Right-click a selected row number for actions that operate on complete rows, including duplicate, delete, and Copy As formats.",
              },
            ],
          },
          {
            title: "Select cells",
            blocks: [
              shot(
                "table-select cell",
                "An individual sku cell active in the products table",
                "Click a cell to make it active. The cyan outline identifies the current cell independently of complete-row selection.",
                "inline-right"
              ),
              {
                type: "paragraph",
                text: "Use the arrow keys to move the active cell. Drag across cells to create a rectangular row-and-column selection, then right-click it for value editing, tab-delimited or JSON copying, and other actions supported by that selection.",
              },
            ],
          },
        ],
      },
      {
        id: "table-shape",
        title: "Customize and save views",
        summary: "Choose visible rows and columns, sort and filter data, resize columns, and save the setup as a View.",
        sections: [
          {
            title: "Show, hide, and select",
            blocks: [
              shot(
                "table-columns_filter",
                "Table View column visibility and row-selection menu",
                "Choose the eye above the row-number gutter to show or hide individual columns, show all or none, and select or clear all rows on the current page.",
                "wide"
              ),
              {
                type: "bullets",
                items: [
                  "Choose a column's eye to toggle only that column.",
                  "Show Columns All or None changes the entire column set at once.",
                  "Select Rows All or None changes row selection on the current page.",
                  "The eye above the gutter turns amber when one or more columns are hidden.",
                ],
              },
            ],
          },
          {
            title: "Sort and filter",
            blocks: [
              shot(
                "table-column_menu",
                "Column menu with descending sort and a LIKE filter",
                "Click a column header to choose its sort direction or filter rows with NULL checks, equality, LIKE searches, or numeric and ordered comparisons.",
                "wide"
              ),
              {
                type: "bullets",
                items: [
                  "The active sort direction appears as an arrow in the column header.",
                  "Text filters support EQUALS, NOT EQUAL, LIKE, and NOT LIKE; comparable values also support greater-than and less-than operators.",
                  "LIKE and NOT LIKE match anywhere in the value by default. Type % (any characters) or _ (one character) to place the wildcards yourself, for example report% for values that start with report. Use \\% or \\_ to match a literal percent sign or underscore.",
                  "A filtered header and the grid's top edge turn amber so an active filter cannot be mistaken for missing data.",
                  "Drag a header edge to resize its column. Clear Filters removes filters and restores hidden columns.",
                ],
              },
              shot(
                "table-filter-auto_suggest",
                "Equals filter showing a list of matching values from the column",
                "Click into the Equals or Not Eq field to see the column's actual values. Type to narrow the list to values that start with your text, then click one or use the arrow keys and Enter to apply it.",
                "wide"
              ),
              {
                type: "bullets",
                items: [
                  "Suggestions are distinct values read live from the table, sorted, up to 50 at a time. The list grows to the bottom of the window and scrolls past that.",
                  "In a query tab the same list appears, but the values come from the query's own result rows rather than from a table.",
                  "A small spinner in the field shows while values load. Escape closes the list; a second Escape closes the menu.",
                  "JSON, text, blob, binary, spatial, and bit columns get no suggestions.",
                  "On tables with more than about 100,000 rows, only indexed columns are suggested, so the lookup stays fast.",
                ],
              },
            ],
          },
          {
            title: "Save complete setups as Views",
            blocks: [
              shot(
                "table-views",
                "Views menu with named table display setups",
                "A View stores the table's complete display setup. Choose a saved name to restore it, Clear View to return to defaults, or enter a name to save the current setup.",
                "wide"
              ),
              {
                type: "paragraph",
                text: "Views remember column visibility and widths, sort direction, filters, and JSON display choices for the table. Integrated peek tabs and nested panels are saved too, with their sizes and complete grid setups. The active View appears in the toolbar, and the badge shows how many named Views are saved.",
              },
            ],
          },
        ],
      },
      {
        id: "table-edit",
        title: "Add and edit data",
        summary: "Insert, change, batch-edit, and delete rows.",
        sections: [
          {
            title: "Editing safely",
            blocks: [
              {
                type: "bullets",
                items: [
                  "Choose Add Row for a form based on the table's column metadata and defaults.",
                  "Double-click an editable cell, make the change, and commit it. Primary-key values scope the generated UPDATE.",
                  "Right-click a row number and choose Duplicate Row to stage a copy as a new row, then edit any values that must be unique.",
                  "Select multiple rows before editing when you intentionally want to apply the same value as a batch.",
                  "Right-click selected rows to delete them. Review the confirmation carefully.",
                ],
              },
              shot(
                "table-edit_cell",
                "A products table cell in edit mode with an annotation pointing to the active value",
                "Double-click a cell to edit it inline. Press Enter to commit the value or Escape to cancel the edit.",
                "wide"
              ),
              shot(
                "table-duplicate_row",
                "A products row duplicated into an editable new row with annotations explaining the workflow",
                "Duplicate Row copies the selected row into a staged NEW row. Change unique or identifying values, then press Enter to insert it or Escape to cancel.",
                "wide"
              ),
              {
                type: "note",
                tone: "warning",
                title: "A primary key matters",
                text: "DB Sage only enables safe inline updates when it can identify a row reliably. Tables without a usable primary key may be read-only in the grid.",
              },
            ],
          },
        ],
      },
      {
        id: "table-move-data",
        title: "Copy, import, and export",
        summary: "Move rows between DB Sage, SQL, spreadsheets, and JSON files.",
        sections: [
          {
            title: "Copy selected rows or cells",
            blocks: [
              shot(
                "table-copy_rows_and_columns",
                "A rectangular two-row, two-column selection with its copy menu open",
                "Drag across cells to select a rectangular range, then right-click it. Copy as tab-delimited text for a spreadsheet, as JSON, or stage the values as new rows in DB Sage.",
                "wide"
              ),
              {
                type: "bullets",
                items: [
                  "Right-click selected row numbers to duplicate rows or copy complete rows in SQL and data formats.",
                  "Right-click a rectangular cell selection to copy only those rows and columns as tab-delimited text or JSON.",
                  "To New Rows opens the row-insert workflow with the selected values staged for review before insertion.",
                ],
              },
            ],
          },
          {
            title: "Import JSON",
            blocks: [
              {
                type: "steps",
                items: [
                  "Choose Import in the table toolbar or Import JSON from the table context menu, then select a JSON file containing an array of objects.",
                  "Review the detected record and property counts and inspect the first record before choosing Next: map fields.",
                ],
              },
              shot(
                "table-import_json",
                "Import JSON dialog previewing the first of four detected records",
                "DB Sage validates the JSON array and previews its first object before any rows are written.",
                "wide"
              ),
              {
                type: "steps",
                start: 3,
                items: [
                  "Map each table column to a JSON property. Choose skip for an auto-increment column or any column that should use its database default.",
                  "Decide whether Continue on error should keep importing after a row fails, then choose Import and review the completion result.",
                ],
              },
              shot(
                "table-import_json_map",
                "Import JSON field mapping dialog with source properties assigned to table columns",
                "Required columns are marked, MySQL types stay visible, and each destination column can receive a JSON property or be skipped.",
                "wide"
              ),
            ],
          },
          {
            title: "Export data",
            blocks: [
              {
                type: "bullets",
                items: [
                  "Export the selected rows—or the full current result—to CSV, JSON, or XLSX.",
                  "Export SQL from a table menu when you need CREATE TABLE plus optional INSERT statements.",
                ],
              },
            ],
          },
        ],
      },
      {
        id: "table-json",
        title: "JSON and Inspector",
        summary: "Search, filter, extract, inspect, and edit large or structured values.",
        sections: [
          {
            title: "Filter rows or customize the JSON display",
            blocks: [
              {
                type: "bullets",
                items: [
                  "Open a JSON column’s menu to filter rows by a property and value, or use SHOW to choose which values appear inside that column’s cells.",
                  "SHOW changes the display, not the stored JSON or the rows returned by the query. Editing and Inspector continue to use the original document.",
                  "The SHOW field stays on one line. Valid edits there update the display immediately; invalid expressions show an error and leave the last valid display applied. Clear SHOW to display the original JSON again.",
                  "JSON display choices are included when you save a Table View.",
                ],
              },
              shot(
                "table-json",
                "Annotated Table View showing a JSON path filter, extracted values, and the Inspector's editable text and tree panes",
                "Enter a JSON path to filter or show extracted values in the grid. Inspector keeps the stored JSON editable beside a collapsible tree, and its search remains active as you select other rows.",
                "wide"
              ),
            ],
          },
          {
            title: "Edit long SHOW expressions",
            blocks: [
              {
                type: "steps",
                items: [
                  "Choose the expand button beside SHOW to open Edit JSON display. Drag its header to move it, or drag its resize corner for more space.",
                  "Type or paste into Expressions. Separate display expressions with commas; newlines can spread a long expression across several lines without starting a new expression.",
                  "At the root of an expression, press Ctrl+Space to list document keys; typing alone never opens the list there. Inside items[…] suggestions appear after a short typing pause. Use Up/Down to choose, Enter or Tab to insert, or Escape to dismiss. Inside items[prop=value] or [prop=value], they show keys from the first item of the corresponding sampled arrays. Each array is sampled once per editor session from up to 100 table rows, merged with up to 100 loaded rows; result grids use loaded rows only. Sampling uses the highest primary-key values when there is a single-column primary key, which need not be the most recently edited rows. Suggestions are hints, not a complete JSON schema; deeper nested array paths are not suggested yet.",
                  "Check Preview against the current row. Use its previous and next buttons to try other loaded rows. With no loaded rows, you can still write and apply valid expressions.",
                  "Use the Expression guide below the panels for examples and notes. Validation appears below Expressions; correct any syntax error before applying.",
                  "Choose Apply to update the column and close both the editor and the column menu, revealing the result. Cancel or Escape discards changes made in the editor and returns to the column menu.",
                ],
              },
            ],
          },
          {
            title: "Paths, arrays, and first matches",
            blocks: [
              {
                type: "bullets",
                items: [
                  "first_name — display the document’s first_name property. Use dotted paths such as address.city for nested properties.",
                  "[prop=x].prop2 — in a root JSON array, find items whose prop equals x and display each matching item’s prop2.",
                  "things[prop=x].prop2 — search the named things array and display prop2 from each matching item. The = selector matches the value exactly.",
                  "items[0].date — display the date of the first item in items. Array indices start at zero.",
                  "[category=favorites][0].name — find the first item in a root array whose category equals favorites, then display its name.",
                  "[category=favorites].0.name — the older dotted index syntax still works. You can also chain bracket indices, such as items[0][1].name, for nested arrays.",
                  "When a path returns multiple values, SHOW joins them with a middle dot ( · ). A path with no matching value displays no extracted value.",
                ],
              },
            ],
          },
          {
            title: "Aliases and joined values",
            blocks: [
              {
                type: "bullets",
                items: [
                  "prop AS test — display the result as test: {prop value}. AS applies to the expression immediately before it.",
                  "first AS First, last AS Last — display two independently labeled values. Without an alias, a single expression shows only its value; multiple expressions use their paths or expressions as labels.",
                  "first + ' ' + last AS Name — join first and last with a literal space and label the result, for example Name: Jane Smith.",
                  "The + operator joins text; it does not perform arithmetic. Missing or null values contribute empty text inside a joined expression. Literal spaces remain, even if a neighboring value is missing.",
                  'first AS "Name, First" — quote an alias containing a comma. Single or double quotes can enclose literal text and aliases; commas and + inside quoted text are literal characters.',
                ],
              },
            ],
          },
          {
            title: "LIKE and NOT LIKE in SHOW",
            blocks: [
              {
                type: "bullets",
                items: [
                  "items[name LIKE 'report%'].name — display names that start with report. LIKE matches the whole value, so use % where additional characters are allowed.",
                  "items[name LIKE '%report%'].name — display names containing report anywhere.",
                  "items[name LIKE 'report_'].name — display names with exactly one character after report. The underscore matches any single character, not just a digit.",
                  "items[name NOT LIKE 'report%'].name — display names that do not start with report.",
                  "Patterns must be quoted. Matching is case-sensitive: Report and report are different. Use \\% or \\_ for a literal percent sign or underscore. The = selector always treats these characters literally.",
                  "LIKE and NOT LIKE exclude missing, null, object, and array values. They work with indexing, aliases, and joined expressions, for example items[name LIKE 'report%'][0].name AS First Report.",
                ],
              },
            ],
          },
          {
            title: "Inspect, search, and edit values",
            blocks: [
              {
                type: "bullets",
                items: [
                  "Select a cell and open Inspector. JSON columns have a raw text editor beside a collapsible tree; read-only query results show the JSON tree without the raw editor. Copy uses the original value, not its SHOW display.",
                  "Search matches are highlighted after a brief pause in typing. Use the previous and next buttons, Enter, or Shift+Enter to move through matches. The active match scrolls near the top where the available content allows.",
                  "Searching expands the tree to expose matches. Clear the search to return to the tree’s previous expanded and collapsed state. Search remains active as you select other rows in the same column; switching columns clears it.",
                  "Large JSON trees display visible rows as you scroll. Search still covers the full document, including content outside the visible area.",
                  "For an editable table cell, change the raw text and choose Save to write the value back. Read-only values retain Copy and Search.",
                ],
              },
            ],
          },
        ],
      },
      {
        id: "table-design",
        title: "Design a table",
        summary: "Create or alter columns, indexes, and foreign keys with live SQL preview.",
        sections: [
          {
            title: "Columns",
            blocks: [
              {
                type: "paragraph",
                text: "Open New Table from Database View or Edit Table from a table toolbar or context menu. The designer generates a live CREATE TABLE or ALTER TABLE preview as you work.",
              },
              shot(
                "table-new",
                "Add New Table designer annotated with the Add Column button, the drag handle for reordering, the table comment, and the SQL preview",
                "Define names, types, lengths, nullability, keys, defaults, auto-increment, unsigned/zerofill, and comments. Select a column to edit its extra options in the Column Options panel below the list: auto-increment, unsigned, and zerofill for numeric types, character set and collation for text types, and a default value for any type. Drag the handle at the right of a row to reorder columns, or select a column and choose Insert Column to add a new column directly above it. The table comment appears as a tooltip when you hover the table's tab, and Copy in the SQL preview copies the generated statement.",
                "wide"
              ),
            ],
          },
          {
            title: "Indexes and foreign keys",
            blocks: [
              {
                type: "paragraph",
                text: "The Indexes and Foreign Keys tabs sit beside Columns. Changes on any tab feed the same SQL preview, and one Save applies them together.",
              },
              shot(
                "table-new_indexes",
                "Table designer Indexes tab with a compound index and a unique index",
                "Add Index creates simple, compound, or unique indexes. Add columns to an index one at a time, set each column's direction, and reorder them with the arrows. Index type and method are chosen per index."
              ),
              shot(
                "table-fks",
                "Table designer Foreign Keys tab with one foreign key and the resulting ALTER TABLE preview",
                "Add Foreign Key picks the local fields, the referenced schema, table, and fields, and the ON UPDATE and ON DELETE actions. The SQL preview shows the exact constraint statements that Save will run."
              ),
              {
                type: "note",
                title: "Review the SQL preview",
                text: "The preview is the most precise description of what Save will do. Read it before applying structural changes to important tables.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "query",
    title: "Query",
    articles: [
      {
        id: "query-write",
        title: "Write and run SQL",
        summary: "Choose context, use completion, run statements, limit results, and cancel.",
        sections: [
          {
            title: "Query toolbar and editor",
            blocks: [
              shot(
                "query-overview",
                "DB Sage query tab annotated with the connection and database selectors, Execute, Saved, the SQL group with History, the * button, Insert and Format, the results toolbar with timings, and the Max rows control in the footer",
                "A query tab combines connection and database selectors, execution tools, the SQL editor, and a results grid. The toolbar's left side holds Execute, Explain, and Saved; its right side, under the SQL label, holds History, the * expander, Insert, and Format. The results toolbar shows server and round-trip times, and Max rows sits in the footer.",
                "wide"
              ),
              {
                type: "steps",
                items: [
                  "Choose the connection and database at the left of the toolbar.",
                  "Write SQL in the editor. Completion suggests keywords, tables, and columns based on FROM and JOIN context, plus words you have already written, such as a table name typed earlier.",
                  "The list opens on its own as you type a keyword, table, or column. When the caret follows a space and nothing is typed yet, press Ctrl+Space to open it.",
                ],
              },
              shot(
                "query-autocomplete",
                "Context-aware SQL completion in the editor",
                "Completion narrows column suggestions to tables already introduced by FROM and JOIN clauses."
              ),
              {
                type: "steps",
                start: 3,
                items: [
                  "Press Ctrl+Enter or choose Execute to run the current statement or selection.",
                  "Use Stop while a long query is running. Adjust Max rows in the results footer before running when you need a larger or unlimited result.",
                ],
              },
            ],
          },
          {
            title: "Expand * into columns",
            blocks: [
              shot(
                "query-expand-star",
                "The * button in the query toolbar and the Replace * with columns dialog with a table picker and a column checklist",
                "When a select list holds a star, the toolbar shows a * button. Its dialog pre-selects the star's table and lets you keep only the columns you want.",
                "inline-right"
              ),
              {
                type: "bullets",
                items: [
                  "The button appears only for a star in a select list: multiplication, stars inside strings or comments, and stars inside {{placeholders}} do not count.",
                  "The table is pre-selected from the star: an alias.* picks that alias's table, a bare * picks the first FROM table. The table field is searchable.",
                  "Use All and None on the column checklist, then OK. The star becomes the kept columns; alias.* keeps its prefix on each column.",
                  "With several stars, the button shows their count and replaces the one nearest the cursor.",
                ],
              },
            ],
          },
        ],
      },
      {
        id: "query-results",
        title: "Work with results",
        summary: "Read multiple result sets, cap rows, filter, inspect, copy, and export.",
        sections: [
          {
            title: "Result sets",
            blocks: [
              {
                type: "bullets",
                items: [
                  "Multi-statement SQL produces numbered result-set tabs with row or affected-row summaries.",
                  "To define a stored procedure, put DELIMITER $$ on its own line before CREATE PROCEDURE, end the definition with END$$, then put DELIMITER ; on its own line. Keep the semicolons inside the procedure body.",
                  "Run CALL and the SELECT that reads its OUT variable together. For example, CALL my_proc(@answer); followed by SELECT @answer; uses the same MySQL session for both statements.",
                  "Max rows protects the app from accidentally fetching a huge result. A capped result is clearly marked.",
                  "Click a row number to select a result row. Ctrl+click another row number to add or remove it, or Shift+click to select a range.",
                  "Choose Copy row or Copy rows beside Export, or press Ctrl+C in the grid, to copy the selected rows with visible column headers as tab-delimited text. For JSON or CSV, right-click a selected row number and choose the format.",
                  "With a cell selected, a copy button appears in the results toolbar. It copies the cell's value as the Inspector would show it.",
                  "The results toolbar separates server execution time from total round-trip and transfer time. Hovering a value shows nothing in the help strip; use the Inspector to read long values.",
                ],
              },
              shot(
                "query-multi",
                "Query tab after running three statements, annotated with the numbered Result tabs above the grid",
                "Each statement gets a numbered Result tab. Switch result sets without rerunning the batch; each result keeps its own rows and status summary."
              ),
            ],
          },
        ],
      },
      {
        id: "query-analysis",
        title: "Explain and analyze",
        summary: "Use execution plans and DB Sage findings to improve a query.",
        sections: [
          {
            title: "From plan to action",
            blocks: [
              {
                type: "steps",
                items: [
                  "Open the Execute menu and choose Explain, or toggle Query Analysis when appropriate.",
                  "Review plan rows, cardinality estimates, access methods, keys, and Extra flags.",
                  "Read DB Sage findings as evidence, then confirm suggested indexes or rewrites against your workload.",
                  "Re-run the plan after a change and compare the estimated and measured behavior.",
                ],
              },
              shot(
                "query-explain",
                "Query Analysis panel showing a score, a ranked list of suggestions, and a suggested index with Copy and Apply buttons",
                "Explain scores the query and lists suggestions with the most impactful first. Each suggestion explains why the behavior matters and may offer a ready-to-run fix. Apply runs the fix; Copy lets you review it first. The Plan tab shows the raw execution plan.",
                "wide"
              ),
            ],
          },
        ],
      },
      {
        id: "query-tools",
        title: "Saved Queries and History",
        summary: "Reuse SQL, inspect history, generate snippets, and choose a formatting style.",
        sections: [
          {
            title: "Reusable query work",
            blocks: [
              {
                type: "paragraph",
                text: "The Saved menu lists saved queries for the current connection and holds the name field for saving the current SQL. When you open a new Query tab, the Saved menu expands automatically so you can pick a query at once; a tab opened with to Query from a table view is the exception, since it already holds its SQL.",
              },
              shot(
                "query-new",
                "Saved queries menu open on a new query tab, listing two saved queries and a Save current query field",
                "",
                "wide"
              ),
              {
                type: "bullets",
                items: [
                  "Save a query with a name, open saved SQL later, or explicitly overwrite the active saved query.",
                  "A saved query also remembers whether the Inspector panel was open, its height, and any column filters on the results grid. Loading the query restores all three.",
                  "A saved query whose SQL holds {{placeholders}} shows a braces icon in the menu, and loading it opens the parameter dialog at once. See Parameterized queries.",
                ],
              },
              shot(
                "query-history",
                "Query History dialog with a page of colored SQL entries, relative timestamps, paging controls, and a resize corner",
                "History keeps recently executed SQL with the time it ran, ten entries per page and colored as in the editor. Click an entry to load it into the editor, remove a single entry with its X, or use Clear all. Drag the bottom-right corner to resize; the size is remembered."
              ),
              {
                type: "bullets",
                items: [
                  "Insert adds generated SQL snippets, including structured helpers such as AS_JSON.",
                  "Format applies the selected formatting style to the current statement.",
                ],
              },
            ],
          },
        ],
      },
      {
        id: "query-params",
        title: "Parameterized queries",
        summary: "Write placeholders that ask for values when the query runs.",
        sections: [
          {
            title: "Placeholders",
            blocks: [
              shot(
                "query-params",
                "SQL editor with two blue placeholders and the Query parameters dialog asking for a text value and a menu choice",
                "Placeholders are colored blue in the editor. Execute or Explain opens the Query parameters dialog, which asks for each value before the query runs.",
                "wide"
              ),
              {
                type: "bullets",
                items: [
                  "{{Primary Email}} asks for a text value labeled Primary Email.",
                  "{{Locked=1|Unlocked=0}} shows a menu with the labels Locked and Unlocked and injects 1 or 0. An option without = uses its label as its value.",
                  "The same name repeated anywhere in the SQL is asked once. Write the options on one instance and repeat the bare name, such as {{State}}, elsewhere.",
                  "Put quotes around a placeholder yourself when the value is a string, as in email = '{{Primary Email}}'. The injected value is escaped, so quotes and backslashes in it are safe.",
                  "Completion stays off inside a placeholder, and the * button ignores stars inside one.",
                ],
              },
            ],
          },
          {
            title: "Menus filled by a query",
            blocks: [
              {
                type: "paragraph",
                text: "{{State^SELECT code, label FROM us_states}} runs the query after the caret when the dialog opens and shows the rows as a searchable menu. One result column is both label and value. Two columns are the value to inject, then the label to show. Rows with a NULL value are skipped, duplicate labels get the value appended, and the list stops at 1,000 rows.",
              },
              {
                type: "bullets",
                items: [
                  "The option query runs on the tab's own connection and database.",
                  "If the option query fails or returns no rows, the field becomes a text input and shows the error under it, so you can still run.",
                  "Your last choice is re-selected when it is still in the list; otherwise the first option is chosen.",
                  "When the placeholder sits inside a quoted string, write the option query's own quotes as \' or \", for example WHERE TABLE_SCHEMA=\'next_dev\'.",
                ],
              },
            ],
          },
          {
            title: "Nested placeholders",
            blocks: [
              shot(
                "query-params-nested",
                "Query parameters dialog with a Database field filled and a Column field whose menu was loaded from that database",
                "An inner placeholder feeds an outer one. The dialog lists the inner field first and re-runs the outer query whenever the inner value changes.",
                "inline-right"
              ),
              {
                type: "paragraph",
                text: "An option query can hold placeholders of its own, written with balanced braces: {{Column^SELECT name FROM cols WHERE db=\'{{Database}}\'}}. The dialog lists Database above Column, shows Column as waiting until Database has a value, then runs the Column query with that value and re-runs it whenever Database changes. A placeholder that depends on itself, directly or through another, is reported as an error.",
              },
            ],
          },
          {
            title: "Run, remember, and save",
            blocks: [
              {
                type: "bullets",
                items: [
                  "Execute and Explain both open the dialog and run the filled-in SQL. The editor keeps the placeholders, so you can run again with new values.",
                  "The dialog pre-fills each field with the value you used last time in that tab.",
                  "Save a parameterized query like any other. It shows a braces icon in the Saved queries menu, and loading it opens the dialog at once and runs on confirm.",
                ],
              },
            ],
          },
        ],
      },
      {
        id: "query-from-table",
        title: "From a table view to a query",
        summary: "Turn a table view, with or without its relation peeks, into SQL you can edit.",
        sections: [
          {
            title: "The to Query button",
            blocks: [
              shot(
                "table-to-query-source",
                "A table view with a filter applied and the Customer peek open in the Relations panel, with the to Query button in the toolbar",
                "The starting point: a table view with its filters, sort, and the peek you want to carry along.",
                "wide"
              ),
              shot(
                "table-to-query",
                "The query tab that to Query generated, with the table's filter in the WHERE clause and a Customer JSON column in the results",
                "to Query opens a new query tab holding the SQL the table view amounts to. With the Relations panel showing, the open peeks at each level become JSON columns.",
                "wide"
              ),
              {
                type: "bullets",
                items: [
                  "Choose to Query in the table toolbar. The new tab lists the visible columns with their aliases, or * when nothing is hidden or aliased, then the view's filters with their values written in, then its sort.",
                  "Filters render exactly as the grid runs them, including JSON path filters, date-only filters, and relation filters.",
                  "The editor is sized to the generated SQL, up to half the pane, and the Inspector opens so you can read the JSON results.",
                ],
              },
            ],
          },
          {
            title: "Relation peeks as JSON columns",
            blocks: [
              {
                type: "bullets",
                items: [
                  "With the Relations panel hidden, you get the plain table query. With it showing, every open peek tab at each level is added as a column named after the tab. In Solo mode only the selected tab at that level is added.",
                  "A has-one peek becomes a JSON_OBJECT of its visible columns, with the peek's aliases as keys, its filters, its sort, and LIMIT 1.",
                  "A has-many peek becomes a JSON_ARRAYAGG of such objects with its filters. MySQL's JSON_ARRAYAGG accepts no ORDER BY, so a has-many peek's sort is not applied.",
                  "A selected nested peek appears as a key inside its parent's object. Each level gets its own table alias, so a self-relation still resolves.",
                  "Hidden peek tabs are left out. Close the tabs you do not want, or turn on Solo and select one tab, before choosing to Query.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "relations",
    title: "Relations and peek",
    articles: [
      {
        id: "relations-concepts",
        title: "How relations work",
        summary: "Connect related data without changing MySQL foreign keys.",
        sections: [
          {
            title: "A DB Sage relation",
            blocks: [
              {
                type: "paragraph",
                text: "Relations are one-way, client-side links between a source column and a target column. They can describe data relationships even when the database has no matching foreign key or index, and they do not modify the schema.",
              },
              {
                type: "bullets",
                items: [
                  "HAS ONE expects a source value to identify one related target row.",
                  "HAS MANY expects a source value to match several target rows.",
                  "The direction matters: define another relation when you want navigation in the reverse direction.",
                  "An optional relation name gives the action a clearer domain label than the target table name.",
                ],
              },
              {
                type: "note",
                title: "Relations are not foreign keys",
                text: "Relations do not depend on foreign keys and should not be confused with them. Any two columns from any two tables can be related, provided the columns share the same values. DB Sage never reads or writes MySQL constraints when you define a relation.",
                tone: "tip",
              },
            ],
          },
          {
            title: "Relations View",
            blocks: [
              shot(
                "relations",
                "Relations View listing four relations grouped by source table, with the search box, + Relation, All (copy), All (delete), Export, and Import toolbar",
                "Relations are grouped by source table and labeled HAS ONE or HAS MANY. Each row shows the label and the matching columns. Click a relation to edit it.",
                "wide"
              ),
              {
                type: "paragraph",
                text: "Relations belong to DB Sage, not to the database, so they travel easily. The All button with the copy icon copies every relation to another database on any connection, which is useful when a copy of a database has the same tables. Export writes the relations to a portable file, and Import reads that file into another database or another DB Sage installation.",
              },
              shot(
                "relations-copy",
                "Copy Relations dialog with connection and database selectors",
                "The All button with the copy icon copies every relation on the current database to another database, on the same or a different connection. Copy stays disabled until you pick a different target."
              ),
            ],
          },
        ],
      },
      {
        id: "relations-manage",
        title: "Create and manage relations",
        summary: "Define, search, edit, copy, export, import, and remove relations.",
        sections: [
          {
            title: "Manage relations",
            blocks: [
              {
                type: "bullets",
                items: [
                  "Open Relations from Database View and choose + Relation.",
                  "Choose source table and column, kind, target table and column, and an optional display name.",
                ],
              },
              shot(
                "relation-edit",
                "Edit Relation dialog with From, Type, To, and Label fields and Delete, Cancel, and Save buttons",
                "A relation is explicit about direction, cardinality, and the two columns whose values must match. Delete Relation removes only the DB Sage relation.",
                "wide"
              ),
              {
                type: "bullets",
                items: [
                  "Search by table, copy all relations to another database, or export/import them as a portable file. Export first shows what the file will contain and how many relations it holds; Import shows the same list above its overwrite warning.",
                  "Refresh after schema changes. The All button with the trash icon removes only DB Sage relations, never database constraints.",
                ],
              },
              shot(
                "relations-export",
                "Export relations dialog listing the DB relations category and the number of relations the file will hold",
                "Export confirms what the file carries before the save prompt.",
                "inline-left"
              ),
              shot(
                "relations-clear-warning",
                "Clear all relations dialog listing tables whose saved peek layouts use these relations, with a peek count per table",
                "Clear All checks the saved layouts for the database. When tables hold peek layouts built on these relations, it lists them so you can export the relations first.",
                "inline-right"
              ),
              {
                type: "note",
                title: "Clearing relations orphans peek layouts",
                tone: "warning",
                text: "Peek layouts are stored per table and keyed by relation. After Clear All, each listed table drops those peeks the next time it opens. Importing a relations file exported beforehand brings the same relations back and reconnects the layouts; relations recreated by hand get new keys and do not.",
              },
            ],
          },
        ],
      },
      {
        id: "relations-peek",
        title: "Peek at related rows",
        summary: "Jump from a cell to related data without losing your place.",
        sections: [
          {
            title: "Open a peek",
            blocks: [
              {
                type: "paragraph",
                text: "A peek shows related rows in the table's integrated workspace, so you can follow data across tables without leaving the table you are working in.",
              },
              {
                type: "paragraph",
                text: "Use the Table View's Relations button to show or hide the peek workspace. Choose Bottom or Right beside Dock at the bottom of the master Relations list to place the list and peek host together below or beside the table. Bottom docking starts at half the rows height; Right docking starts at half the table area width.",
              },
              {
                type: "paragraph",
                text: "Drag the workspace's top edge when below, or its left edge when beside the table, to resize it. Double-click that edge to split the space evenly. Each position remembers its own size, and docking is saved with table state and Views.",
              },
              {
                type: "paragraph",
                text: "Showing Relations automatically hides the parent table's Inspector; you can reopen it with the Inspector button. Select parent rows to update related data. Tab titles dim when there are no related records, and HAS MANY tabs show positive row counts. Hiding the workspace preserves its active tab and peek settings.",
              },
              {
                type: "paragraph",
                text: "Click a relation name to open just that relation's peek tab. Clicking other relation names adds their tabs; clicking an open relation name again closes its tab. Click a tab header to switch tabs without closing it.",
              },
              {
                type: "paragraph",
                text: "The same behavior applies inside peeks: child tabs open underneath that peek's rows and Inspector, initially using half the available rows height. Closing the last child tab collapses its panel. Each child follows its immediate parent's selected row. Drag each group's top edge to adjust its height. Open nested peek tabs and their settings are saved with the enclosing workspace.",
              },
              {
                type: "paragraph",
                text: "Relations that reverse a table relationship along the current peek path and point to the same ancestor row or record set are hidden from the peek's Relations list. Relations from different source tables open their own peeks even when they target the same records. Another row in the same table can still open a new peek.",
              },
              {
                type: "steps",
                items: [
                  "In Table View, click the purple Relations button in the toolbar, then select any cell or row.",
                  "Choose the named relation in the Relations panel. If none exists, use New Relation from the panel header.",
                  "DB Sage opens a focused window filtered to matching rows in the target table.",
                  "Use Inspector inside the peek for large values, or Open Table to promote the result to a full filtered tab.",
                ],
              },
              shot(
                "relations-menu",
                "Table View annotated with the purple relation icon on a column header and the Relations panel open beside the grid for the selected row",
                "A purple icon and purple header text mark a column that has a relation. The Relations button in the toolbar opens the Relations panel, which follows the selected row; choose a relation there to open an integrated peek tab. The pencil beside each relation edits it, and New Relation starts a new one.",
                "wide"
              ),
            ],
          },
          {
            title: "Work inside a peek",
            blocks: [
              {
                type: "paragraph",
                text: "Peeks stay inside the integrated host. Switch between relation tabs, resize the host, or dock it below or beside the parent table.",
              },
              {
                type: "bullets",
                items: [
                  "Sort and filter columns in a peek the same way as in Table View, and use Inspector for large values.",
                  "Relations nest. If the peeked table has its own relations, open the Relations panel in the peek and choose one to open a child peek from it.",
                ],
              },
              {
                type: "note",
                title: "Peek layouts are saved with Views",
                text: "When you save a Table View, its integrated peek layout is saved with it: docking, panel sizes, open tabs and nested panels, plus each peek's column visibility, widths, sort, filters, JSON display choices, and Inspector state. Older Views that stored separate peek windows are restored as integrated tabs.",
                tone: "tip",
              },
              {
                type: "paragraph",
                text: "With well-chosen relations and a saved peek layout, you can build an advanced data mining setup: select a row in the parent table, and every level of related data updates at once.",
              },
            ],
          },
          {
            title: "Peek panel workspace tips",
            blocks: [
              {
                type: "paragraph",
                text: "Peek panel layouts can be completely customized per table, per database. You can configure them to navigate as deep as the relation graph goes.",
              },
              {
                type: "paragraph",
                text: "Each peek panel table is bound to the parent table's selected row. Selecting a new row in the parent table updates related tables all the way through the relation graph.",
              },
              {
                type: "paragraph",
                text: "Navigating Relations is powerful, but it imposes overhead that should be considered carefully. With a complex, multi-level peek panel layout, selecting a cell in the main table may trigger several additional MySQL queries to count and fetch related data. This additional work occurs per parent table row selection. The impact depends largely on the index quality and table size of all the related tables.",
              },
              {
                type: "paragraph",
                text: "For more involved layouts, consider hiding the Relations panel before you close the table.",
              },
              {
                type: "note",
                title: "Close Relations automatically",
                text: "To automatically close the Relations panel when closing a table, enable Always close Relations panel on Table/Query close in File > Settings.",
                tone: "tip",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "workspace",
    title: "Workspace",
    articles: [
      {
        id: "workspace-tabs",
        title: "Tabs, windows, and zoom",
        summary: "Arrange the app around the task you are doing.",
        sections: [
          {
            title: "Tabs and panes",
            blocks: [
              shot(
                "tabs-windows",
                "DB Sage tab bar and pane controls",
                "Reorder tabs by dragging, pop a tab into its own window, and drag a detached tab back to the main tab bar to dock it."
              ),
              {
                type: "bullets",
                items: [
                  "Drag the vertical splitter to resize the connection sidebar.",
                  "Zoom applies independently to the sidebar or main pane, based on the last pane you focused.",
                  "Ctrl+W closes the active tab. Unsaved designer tabs ask before closing.",
                  "With more than one tab open, drag within the tab bar to reorder tabs. The drag indicator shows Reorder: followed by the tab’s name.",
                  "Drag a table, query, or comparison tab outside the tab bar and release to open it in a new window. The indicator changes to Open {tab name} in a new window. A single tab can still be detached.",
                  "Database View tabs stay in the main window. They can be reordered when other tabs are open, but cannot be detached; a lone Database View tab cannot be dragged.",
                  "Right-click a tab for close options or choose Open in New Window when a comparison or query deserves its own window.",
                ],
              },
            ],
          },
        ],
      },
      {
        id: "workspace-settings",
        title: "Transfer workspace and update",
        summary: "Move your workspace or a database setup between installations, and keep the application current.",
        sections: [
          {
            title: "Import and export a workspace",
            blocks: [
              shot(
                "main-file-import",
                "File menu showing Import Workspace and Export Workspace",
                "Open the File menu to import a .dbsage workspace file or create one for transfer to another installation.",
                "inline-right"
              ),
              {
                type: "paragraph",
                text: "A workspace file (.dbsage) can carry connection profiles, relations, table folders, column setups, table view presets, and saved queries. It does not carry the application settings shown in the Settings dialog. Export Workspace lets you choose the categories to include. A passphrase is required when connections are included because they contain saved passwords; for other categories, encryption is optional.",
              },
              {
                type: "note",
                title: "Passphrases cannot be recovered",
                text: "Store an export passphrase separately from the .dbsage file. DB Sage cannot open an encrypted export without it.",
              },
            ],
          },
          {
            title: "Open and unlock an import",
            blocks: [
              shot(
                "main-import_dialog",
                "Import Workspace dialog with a selected .dbsage file and masked passphrase",
                "Choose the exported .dbsage file and enter its passphrase when it is encrypted, then choose Continue to preview its contents.",
                "inline-left"
              ),
              {
                type: "steps",
                items: [
                  "Choose File > Import Workspace, then select the .dbsage file.",
                  "Enter the passphrase if the export is encrypted. Leave it empty for an unencrypted export.",
                  "Choose Continue. DB Sage validates and reads the file without merging anything yet.",
                ],
              },
            ],
          },
          {
            title: "Choose what to merge",
            blocks: [
              shot(
                "main-import_dialog-confirm",
                "Import Workspace preview listing selectable categories and item counts",
                "The preview shows how many items each category contains. Clear any category you do not want to merge before choosing Import.",
                "inline-right"
              ),
              {
                type: "paragraph",
                text: "Import merges only the checked categories. Items with matching internal IDs are updated and new items are added; categories you clear remain unchanged. Review the counts, choose Import, and wait for the completion summary before closing the dialog.",
              },
              shot(
                "main-import-host-map",
                "Import Workspace step 2 with a host that has no matching connection and a menu to pick the connection it belongs to",
                "A host with no connection here can be pointed at one of your connections before the merge.",
                "inline-left"
              ),
              {
                type: "paragraph",
                text: "Folders, relations, layouts, and saved queries are stored under the host name of the connection they belong to. If the file names a host that none of your connections use, for example localhost on the old computer and 192.168.1.20 here, the dialog lists that host and lets you pick the connection it should belong to. Choose Keep to import it under the original host name instead; it becomes visible once you add a connection to that host.",
              },
            ],
          },
          {
            title: "Move a database setup to another database",
            blocks: [
              shot(
                "db-export-setup",
                "Export database setup dialog listing DB relations, table folder names, column filters and peek layouts, saved views, and saved queries",
                "Export database setup shows the five categories the file will carry before asking where to save it.",
                "inline-right"
              ),
              {
                type: "steps",
                items: [
                  "Open the source database and choose Export database setup in its toolbar. A dialog lists what the file will contain: saved queries, relations, table folder names, column filters, peek window layouts, and saved views for that database. Connection passwords and other databases are excluded. Choose Export, then pick where to save the file. File > Export Workspace remains the full-application backup tool.",
                  "Open the destination database, choose Import database setup in its toolbar, and select the exported file. The dialog lists the same items and states that they will be replaced for that database. The source and destination database names do not need to match. There are no categories or database mappings to select.",
                  "Choose Import to apply the setup directly. Check compatibility is optional; it shows counts and skipped items without applying anything. Compatibility is checked during import even if you do not request the preview.",
                  "Matching items are replaced. Folders are merged: a table already in a destination folder stays there, only unfoldered tables move into imported folders, and existing folders are kept. Missing tables, columns, and unavailable relation peeks are skipped and listed in the completion details. Tables and columns are matched by exact name.",
                  "Open destination table tabs reload automatically with their integrated peeks. Nested peeks use your destination connection and follow its selected rows. Database tables and data are unchanged.",
                  "Saved query text is copied unchanged. If it explicitly names the source database, edit those names before running the query against another database.",
                ],
              },
            ],
          },
          {
            title: "Updates",
            blocks: [
              {
                type: "paragraph",
                text: "Help > About DB Sage shows the installed version and checks for updates. When an update is available, DB Sage can download the installer and launch it after the download completes.",
              },
            ],
          },
        ],
      },
      {
        id: "workspace-shortcuts",
        title: "Keyboard shortcuts",
        summary: "Keep common navigation and execution commands under your fingers.",
        sections: [
          {
            title: "Application shortcuts",
            blocks: [
              {
                type: "keys",
                items: [
                  ["F1", "Open Help"],
                  ["Ctrl + Enter", "Run the current query or selection"],
                  ["Ctrl + W", "Close the active tab"],
                  ["Ctrl + =", "Zoom in on the focused pane"],
                  ["Ctrl + -", "Zoom out on the focused pane"],
                  ["Ctrl + 0", "Reset zoom on the focused pane"],
                  ["Ctrl + wheel", "Zoom the pane under the pointer"],
                  ["Arrow keys", "Move the active grid cell"],
                  ["Escape", "Leave editing, close Inspector, or close a dialog"],
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];

export const DEFAULT_HELP_ARTICLE = "welcome";

export function findHelpArticle(id: string) {
  for (const group of HELP_GROUPS) {
    const article = group.articles.find((candidate) => candidate.id === id);
    if (article) return { group, article };
  }
  return { group: HELP_GROUPS[0], article: HELP_GROUPS[0].articles[0] };
}

export function articleSearchText(article: HelpArticle) {
  const blockText = article.sections.flatMap((section) => [
    section.title,
    ...section.blocks.flatMap((block) => {
      if (block.type === "paragraph") return [block.text];
      if (block.type === "bullets" || block.type === "steps") return block.items;
      if (block.type === "note") return [block.title, block.text];
      if (block.type === "screenshot") return [block.alt, block.caption];
      return block.items.flat();
    }),
  ]);
  return [article.title, article.summary, ...blockText].join(" ").toLowerCase();
}
