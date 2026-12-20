import { useEffect, useState } from "react";

import { AddTask, deleteTasks, listTasks, updateTask } from "./api/taskAPI";

import { Table, useOverlayState, EmptyState, toast } from "@heroui/react"

import Button from "./components/Button"
import TaskModal from "./components/TaskModal";
import Status from "./components/Status";
import Loading from "./components/Loading";
import DeleteModal from "./components/DeleteModal";


function App() {
  const TaskModalState = useOverlayState();
  const deleteModalState = useOverlayState()
  
  // ambil semua
  const [tasks, setTasks] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [isError, setIsError] = useState(false)
  useEffect( () => {
      let ignore = false
      const fetching = async () => {
        setIsLoading(true)
        try {
          const data = await listTasks()
          if (ignore) return ;
          setTasks(data)
          setIsLoading(false)
        } catch (err) {
          setIsError(true)
          setIsLoading(false)
        } finally {
          setIsLoading(false)
        }
      }
      fetching()
      return () => {
        ignore = true
      }
  }, [])


  // create
  const [newTask, setNewTask] = useState(null)
  const handleAddTask = async () => {
    try {
      const res = await AddTask(newTask)
      setTasks(prev => [...prev, res])
      setNewTask(null)
      toast.success("Tugas berhasil ditambahkan!")
    } catch (err) {
      toast.danger("Gagal menambahkan tugas")
    }
  }

  // update
  const [toUpdate, setToUpdate] = useState(null)
  const handleUpdate = async () => {
    try {
      const res = await updateTask(toUpdate, toUpdate.id)
      setTasks(prev => {
        const a = prev.filter(itm => itm.id != res.id )
        return [...a, res]
      })
      setToUpdate(null)
      toast.success("Tugas diperbarui")
    } catch (err) {
      toast.danger("Gagal memperbarui tugas")
    }
  }

  // delete 
  const [toDelete, setToDelete] = useState(null)
  const handleDelete = async () => {
    try {
      const res = await deleteTasks(toDelete)    
      setTasks(prev => {
        const a = prev.filter(itm => itm.id != toDelete )
        return a
      })
      setToDelete(null)
      toast.success("Tugas berhasil dihapus")
    } catch (err) {
      toast.danger("Gagal menghapus tugas")
    }
  }


  return (
    <main className="container mx-auto ">
      <div className="flex justify-center mt-10">
        <div className="space-y-5 px-5" >
          <div className="flex justify-between items-center ">
            <h1 className="text-3xl font-bold ">TO DO LIST</h1>
            <TaskModal actionName={"Tambahkan Tugas"} data={newTask} setData={setNewTask} handleAction={handleAddTask}>
              <Button.Add />
            </TaskModal>
          </div>
           <Table>
            <Table.ScrollContainer className="">
              <Table.Content aria-label="Team members" className="min-w-4xl">
                <Table.Header>
                  <Table.Column isRowHeader className={"w-16"}>No </Table.Column>
                  <Table.Column >Tugas</Table.Column>
                  <Table.Column className="w-30">Status</Table.Column>
                  <Table.Column className="w-60">Actions</Table.Column>
                </Table.Header>
                <Table.Body 
                    renderEmptyState={() => {
                      if (isError) return (
                        <EmptyState className="flex h-50 w-full flex-col items-center justify-center gap-4 text-center">
                          <span className="text-sm text-muted">Terjadi Kesalahan</span>
                        </EmptyState>
                      ) 
                      else return (
                        <EmptyState className="flex h-50 w-full flex-col items-center justify-center gap-4 text-center">
                          <span className="text-sm text-muted">data kosong</span>
                        </EmptyState>
                      )

                    }}
                >
                  {!isLoading ? 
                    [...tasks].reverse().map((task, i) => (
                      <Table.Row  key={i} className={"h-13"}>
                        <Table.Cell >{i + 1}</Table.Cell>
                        <Table.Cell  className={" "}>{task.title}</Table.Cell>
                        <Table.Cell > <Status value={task.status}/>  </Table.Cell>
                        <Table.Cell className="space-x-2.5 ">
                            <Button.Edit onClick={() => {
                                setToUpdate(task)
                                TaskModalState.open()
                            }}/> 
                            <Button.Delete onClick={() => {
                              deleteModalState.open()
                              setToDelete(task.id)
                            }}/> 
                        </Table.Cell>
                      </Table.Row>
                    ))
                    :
                    <Loading/>
                  }
  
                </Table.Body>
              </Table.Content>
            </Table.ScrollContainer>
          </Table>
        </div>
      </div>
      <TaskModal 
        isOpen={TaskModalState.isOpen} 
        setData={setToUpdate} 
        data={toUpdate} 
        onOpenChange={TaskModalState.setOpen} 
        actionName="Perbarui Tugas"
        handleAction={handleUpdate}
      />
      <DeleteModal handleDelete={handleDelete} isOpen={deleteModalState.isOpen} onOpenChange={deleteModalState.setOpen} />
      
    </main>
  )
}

export default App
