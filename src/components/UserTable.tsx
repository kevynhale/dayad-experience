// ...rest of file unchanged...
// Only the <thead> section is updated for table header style

// ...inside UserTable component...
              <table className="w-full text-sm" style={{ minWidth: 900 }}>
                <thead>
                  <tr className="border-t border-b border-gray-200 dark:border-[#23272c] border-[1px]">
                    {orderedColumns.map((colKey) => {
                      if (!visible[colKey]) return null;
                      if (colKey === "name") {
                        return (
                          <th key={colKey} className={`px-4 py-3 text-left min-w-[180px] font-bold bg-white dark:bg-[#23272c]`}>
                            <div className="flex items-center gap-2">
                              <SquareCheckbox
                                checked={allSelected}
                                indeterminate={someSelected}
                                onCheckedChange={handleSelectAllCheckbox}
                                aria-label="Select all"
                                className="w-4 h-4"
                                iconClassName="w-3 h-3"
                              />
                              <button
                                type="button"
                                onClick={handleNameSort}
                                className="p-0 m-0 bg-transparent border-0 focus:outline-none flex items-center"
                                aria-label="Sort by name"
                                tabIndex={0}
                              >
                                {nameSort === "asc" ? (
                                  <ArrowUp className="w-4 h-4 text-gray-500 dark:text-gray-300" />
                                ) : (
                                  <ArrowDown className="w-4 h-4 text-gray-500 dark:text-gray-300" />
                                )}
                              </button>
                              <span className="font-bold">Name</span>
                            </div>
                          </th>
                        );
                      }
                      if (colKey === "email") {
                        return (
                          <th key={colKey} className="px-4 py-3 text-left min-w-[200px] font-bold bg-white dark:bg-[#23272c]">Email</th>
                        );
                      }
                      if (colKey === "status") {
                        return (
                          <th key={colKey} className="px-4 py-3 text-left min-w-[120px] font-bold bg-white dark:bg-[#23272c]">
                            <div className="flex items-center gap-1">
                              <span className="font-bold">Status</span>
                              <Info className="w-4 h-4 text-gray-900 dark:text-gray-200" />
                            </div>
                          </th>
                        );
                      }
                      if (colKey === "role") {
                        return (
                          <th key={colKey} className="px-4 py-3 text-left min-w-[180px] font-bold bg-white dark:bg-[#23272c]">Role</th>
                        );
                      }
                      if (colKey === "userGroups") {
                        return (
                          <th key={colKey} className="px-4 py-3 text-left min-w-[160px] font-bold bg-white dark:bg-[#23272c]">User groups</th>
                        );
                      }
                      if (colKey === "capabilities") {
                        return (
                          <th key={colKey} className="px-4 py-3 text-left min-w-[160px] font-bold bg-white dark:bg-[#23272c]">Capabilities</th>
                        );
                      }
                      if (colKey === "extension") {
                        return (
                          <th key={colKey} className="px-4 py-3 text-left min-w-[120px] font-bold bg-white dark:bg-[#23272c]">Primary extension</th>
                        );
                      }
                      return null;
                    })}
                  </tr>
                </thead>
                {/* ...rest of table unchanged... */}