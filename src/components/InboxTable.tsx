<tbody>
                    {paged.map((inbox) => (
                      <tr key={inbox.id} className="border-b border-gray-100 dark:border-[#23272c] hover:bg-gray-50 dark:hover:bg-[#23272c]">
                        {columnOrder.map((colKey) => {
                          if (!visible[colKey]) return null;
                          if (colKey === "name") {
                            return (
                              <td key={colKey} className={`${cellPad} ${rowPad}`}>
                                <div className="flex items-center gap-2">
                                  <SquareCheckbox
                                    checked={selected.includes(inbox.id)}
                                    onCheckedChange={() => toggleSelect(inbox.id)}
                                    aria-label={`Select ${inbox.name}`}
                                    className="w-4 h-4"
                                    iconClassName="w-3 h-3"
                                  />
                                  <span className="font-medium text-black dark:text-white">{inbox.name}</span>
                                </div>
                              </td>
                            );
                          }
                          if (colKey === "channels") {
                            if (inbox.channels.length === 0) {
                              return (
                                <td key={colKey} className={`${cellPad} ${rowPad}`}>
                                  <span className="text-gray-700 dark:text-gray-300">—</span>
                                </td>
                              );
                            }
                            if (inbox.channels.length === 1) {
                              return (
                                <td key={colKey} className={`${cellPad} ${rowPad}`}>
                                  <span className="text-black dark:text-white">
                                    {inbox.channels[0].label}
                                  </span>
                                </td>
                              );
                            }
                            return (
                              <td key={colKey} className={`${cellPad} ${rowPad}`}>
                                <div
                                  onMouseEnter={() => setHoveredPopover(inbox.id)}
                                  onMouseLeave={() => setHoveredPopover(null)}
                                  className="inline-block"
                                >
                                  <Popover open={hoveredPopover === inbox.id}>
                                    <PopoverTrigger asChild>
                                      <button
                                        className="text-black dark:text-white font-medium underline underline-offset-2 hover:text-[#316be8] focus:text-[#316be8] transition"
                                        type="button"
                                        tabIndex={0}
                                      >
                                        {inbox.channels.length} channels
                                      </button>
                                    </PopoverTrigger>
                                    <PopoverContent align="start" className="w-80 p-0">
                                      <div className="p-3">
                                        {inbox.channels.map((ch, idx) => (
                                          <div key={idx} className="flex items-center gap-2 py-1">
                                            <span>
                                              {CHANNEL_ICONS[ch.type] || null}
                                            </span>
                                            <span className="font-medium text-black">{ch.label}</span>
                                            {ch.extra && (
                                              <span className="ml-2 text-gray-500 text-sm">{ch.extra}</span>
                                            )}
                                          </div>
                                        ))}
                                      </div>
                                    </PopoverContent>
                                  </Popover>
                                </div>
                              </td>
                            );
                          }
                          if (colKey === "team") {
                            return (
                              <td key={colKey} className={`${cellPad} ${rowPad}`}>
                                {inbox.team.length === 0 ? (
                                  <span className="text-gray-700 dark:text-gray-300">—</span>
                                ) : (
                                  <div className="flex items-center gap-1">
                                    {inbox.team.slice(0, 3).map((member, idx) => (
                                      <Avatar key={idx} className={`w-8 h-8 ${member.color}`}>
                                        <AvatarFallback className="text-white font-bold text-base" style={{ background: "transparent" }}>
                                          {member.initials}
                                        </AvatarFallback>
                                      </Avatar>
                                    ))}
                                    {inbox.team.length > 3 && (
                                      <span className="ml-1 text-xs font-semibold bg-gray-900 text-white rounded-full px-2 py-1">
                                        +{inbox.team.length - 3}
                                      </span>
                                    )}
                                  </div>
                                )}
                              </td>
                            );
                          }
                          return null;
                        })}
                      </tr>
                    ))}
                    {paged.length === 0 && (
                      <tr>
                        <td colSpan={columnOrder.length} className="text-center py-8 text-gray-400 dark:text-gray-500">
                          No inboxes found.
                        </td>
                      </tr>
                    )}
                  </tbody>