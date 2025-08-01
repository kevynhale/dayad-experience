// ...rest of file unchanged...
// Only the <thead> sections are updated for table header style

// ...inside RolesAndPermissions component...
                <div className="w-full overflow-hidden bg-white dark:bg-[#23272c] max-w-full min-h-0 flex-1 flex flex-col" style={{ minWidth: 400 }}>
                  <table className="w-full text-sm" style={{ minWidth: 700 }}>
                    <thead>
                      <tr className="border-t border-b border-gray-200 dark:border-[#23272c] border-[1px]">
                        {columnOrder.map((colKey) => {
                          if (!visible[colKey]) return null;
                          const col = columns.find(c => c.key === colKey)!;
                          return (
                            <th
                              key={colKey}
                              className="px-4 py-3 text-left font-bold bg-white dark:bg-[#23272c] text-black dark:text-white"
                            >
                              {col.label}
                            </th>
                          );
                        })}
                      </tr>
                    </thead>
                    {/* ...rest of table unchanged... */}
                </div>
                {/* ... */}
              <div className="w-full overflow-hidden bg-white dark:bg-[#23272c] max-w-full min-h-0 flex flex-col" style={{ minWidth: 400 }}>
                <table className="w-full text-sm" style={{ minWidth: 700 }}>
                  <thead>
                    <tr className="border-t border-b border-gray-200 dark:border-[#23272c] border-[1px]">
                      <th className="px-4 py-3 text-left font-bold bg-white dark:bg-[#23272c] text-black dark:text-white min-w-[320px]">
                        Permission
                      </th>
                      <th className="px-4 py-3 text-right font-bold bg-white dark:bg-[#23272c] text-black dark:text-white min-w-[80px]">
                        Users with permission
                      </th>
                    </tr>
                  </thead>
                  {/* ...rest of table unchanged... */}